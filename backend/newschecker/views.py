import json
import os
import joblib
import traceback
import random
import requests
import xml.etree.ElementTree as ET
import re
from datetime import datetime, timedelta, time, date
from .models import NewsHistory, TruthReport, ReportInteraction, ReportComment, InfoShieldUpdate, Feedback
from .gemini_utils import analyze_with_gemini, analyze_image_with_gemini, fetch_url_content, QUOTA_EXCEEDED_MSG, API_KEY_INVALID_MSG, GEMINI_ERROR_MSG
from .mongo_utils import get_db_handle, get_history_collection

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login
from django.core.exceptions import ObjectDoesNotExist
from django.utils import timezone


# ------------------ LOAD ML ------------------

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

MODEL_PATH = os.path.join(BASE_DIR, "ml", "fake_model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "ml", "vectorizer.pkl")

model = None
vectorizer = None

if os.path.exists(MODEL_PATH) and os.path.exists(VECTORIZER_PATH):
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
    print("ML Model Loaded Successfully")
else:
    print("ML model or vectorizer not found.")
    print("Looking for:", MODEL_PATH)
    print("Looking for:", VECTORIZER_PATH)


# ------------------ PREDICT ------------------

@csrf_exempt
def predict_text(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body.decode("utf-8"))
            text = data.get("news", "")

            if not text:
                return JsonResponse({"error": "No text provided"}, status=400)

            if model is None or vectorizer is None:
                return JsonResponse({"error": "Model not loaded"}, status=500)

            vec = vectorizer.transform([text])
            pred = model.predict(vec)[0]

            result = "Real News" if pred == 1 else "Fake News"

            # Save to MongoDB using Django Model
            try:
                history_entry = NewsHistory.objects.create(
                    user=request.user if request.user.is_authenticated else None,
                    text=text,
                    result=result,
                    detailed_analysis=f"ML Prediction: {result}",
                    type="text"
                )
                print(f"DEBUG: Stored prediction in MongoDB. Entry ID: {history_entry.id}")
            except Exception as mongo_err:
                print(f"CRITICAL: Failed to store prediction in MongoDB: {mongo_err}")
                # We still return the prediction even if storage fails, but we logged the error

            return JsonResponse({"prediction": result})

        except Exception as e:
            print("PREDICT ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def analyze_news(request):
    if request.method == "POST":
        print(f"DEBUG: analyze_news called. User: {request.user}, Is Authenticated: {request.user.is_authenticated}")
        try:
            # Handle Multipart (Image Upload)
            if request.content_type.startswith('multipart/form-data'):
                image = request.FILES.get('image')
                if not image:
                    return JsonResponse({"error": "No image uploaded"}, status=400)
                
                # Gemini Vision Analysis
                gemini_result = analyze_image_with_gemini(image)

                # Check for known Gemini error sentinels — return early before DB save
                if any(gemini_result.startswith(pre) for pre in ["QUOTA_EXCEEDED", "API_KEY_INVALID", "GEMINI_ERROR"]):
                    status_code = 503
                    if "QUOTA" in gemini_result: status_code = 429
                    if "API_KEY" in gemini_result: status_code = 401
                    return JsonResponse({"error_code": gemini_result.split(":")[0], "message": gemini_result}, status=status_code)

                # Determine Simple Result from Gemini Text (Heuristic)
                result = "Fake News" if "fake" in gemini_result.lower() or "manipulated" in gemini_result.lower() else "Real News"
                if "uncertain" in gemini_result.lower() or "cannot determine" in gemini_result.lower():
                    result = "Uncertain"
                
                # Save to MongoDB using Django Model
                history_entry = None
                try:
                    history_entry = NewsHistory.objects.create(
                        user=request.user if request.user.is_authenticated else None,
                        text="Image Upload Analysis",
                        result=result,
                        detailed_analysis=gemini_result,
                        type="image"
                    )

                    # Django ORM with Djongo already saves to MongoDB
                    print(f"DEBUG: Stored image analysis in MongoDB. Entry ID: {history_entry.id}")
                except Exception as mongo_err:
                    print(f"CRITICAL: Failed to store image analysis in MongoDB: {mongo_err}")

                entry_id = str(history_entry.id) if history_entry else ""
                return JsonResponse({"result": result, "detailed_analysis": gemini_result, "id": entry_id})

            # Handle JSON (Text or URL)
            else:
                data = json.loads(request.body.decode("utf-8"))
                mode = data.get("mode", "text")
                content = data.get("content", "")
                
                if not content:
                     return JsonResponse({"error": "No content provided"}, status=400)

                analysis = ""
                result = "Unknown"
                text_to_save = content

                from .gemini_utils import get_search_context, fetch_url_content, analyze_with_gemini, generate_text

                if mode == "url":
                    # 1. Try to scrape the article content thoroughly
                    fetched_text = fetch_url_content(content)

                    if fetched_text:
                        # Scraping succeeded — analyze the content
                        print(f"DEBUG: URL scraped successfully ({len(fetched_text)} chars)")
                        # In URL mode, the URL itself IS the context, but we add search context if it's a suspicious link
                        search_ctx = ""
                        if any(x in content.lower() for x in [".top", ".xyz", ".link", ".online", "verify"]):
                             search_ctx = get_search_context(content)
                        
                        analysis = analyze_with_gemini(fetched_text, context=search_ctx)
                    else:
                        # Scraping failed — Fallback: analyze based on the URL and search metadata
                        print(f"DEBUG: URL scraping failed for {content}. Using Search-Enhanced Fallback.")
                        search_ctx = get_search_context(content)
                        fallback_prompt = (
                            f"The following URL was submitted for verification: {content}\n\n"
                            f"The website content could not be directly fetched. Use the search context below and your internal knowledge to identify this source.\n\n"
                            f"{search_ctx}\n\n"
                            f"Response Format:\n"
                            f"VERDICT: [Real News (Authentic) OR Fake News (Suspicious)]\n"
                            f"EXPLANATION: [3 concise sentences explaining the source and trustworthiness.]\n\n"
                            f"COMPLETION MANDATE: YOU MUST FINISH THE EXPLANATION. END WITH A PERIOD. "
                        )
                        analysis = generate_text(fallback_prompt, timeout=45)

                else: # mode == "text"
                    # For text, perform a thorough search to cross-verify against official portals
                    search_ctx = get_search_context(content)
                    analysis = analyze_with_gemini(content, context=search_ctx)
                
                # Check for known Gemini error sentinels
                if any(analysis.startswith(pre) for pre in ["QUOTA_EXCEEDED", "API_KEY_INVALID", "GEMINI_ERROR"]):
                    status_code = 503
                    if "QUOTA" in analysis: status_code = 429
                    if "API_KEY" in analysis: status_code = 401
                    return JsonResponse({"error_code": analysis.split(":")[0], "message": analysis}, status=status_code)

                # Decide result based on keywords IN THE RESPONSE
                lower_analysis = analysis.lower()
                
                # First check for the explicit VERDICT header we requested
                if "verdict: real news" in lower_analysis or "verdict: authentic" in lower_analysis:
                     result = "Real News"
                elif "verdict: fake news" in lower_analysis or "verdict: suspicious" in lower_analysis:
                     result = "Fake News"
                elif "verdict: uncertain" in lower_analysis:
                     result = "Uncertain"
                # Fallback to general keyword mapping
                elif "real news" in lower_analysis or "authentic" in lower_analysis or "legitimate website" in lower_analysis:
                     result = "Real News"
                elif "fake news" in lower_analysis or "fraudulent" in lower_analysis or "misleading" in lower_analysis:
                     result = "Fake News"
                elif "real" in lower_analysis or "legitimate" in lower_analysis or "credible" in lower_analysis:
                     result = "Real News"
                elif "fake" in lower_analysis or "false" in lower_analysis:
                     result = "Fake News"
                else:
                     result = "Uncertain"

                # Save to MongoDB using Django Model
                history_entry = None
                try:
                    history_entry = NewsHistory.objects.create(
                        user=request.user if request.user.is_authenticated else None,
                        text=text_to_save,
                        result=result,
                        detailed_analysis=analysis,
                        type=mode
                    )

                    # Django ORM with Djongo already saves to MongoDB
                    print(f"DEBUG: Stored {mode} analysis in MongoDB. Entry ID: {history_entry.id}")
                except Exception as mongo_err:
                    print(f"CRITICAL: Failed to store {mode} analysis in MongoDB: {mongo_err}")

                entry_id = str(history_entry.id) if (history_entry and hasattr(history_entry, 'id')) else ""
                return JsonResponse({"result": result, "detailed_analysis": analysis, "id": entry_id})

        except Exception as e:
            print("ANALYZE ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def get_dashboard_stats(request):
    if request.method == "GET":
        try:
            if not request.user.is_authenticated:
                return JsonResponse({"error": "Unauthorized"}, status=401)

            user = request.user
            
            # Use Django ORM for stats (now backed by MongoDB via Djongo)
            total_checks = NewsHistory.objects.filter(user=user).count()
            real_news = NewsHistory.objects.filter(user=user, result="Real News").count()
            fake_news = NewsHistory.objects.filter(user=user, result="Fake News").count()

            # Get recent 10 checks for this user
            recent_history = NewsHistory.objects.filter(user=user).order_by('-created_at')[:10]
            
            recent_activity = []
            for item in recent_history:
                recent_activity.append({
                    "text": getattr(item, 'text', getattr(item, 'content', 'No content')),
                    "result": item.result,
                    "created_at": item.created_at.strftime("%H:%M:%S")
                })

            stats = {
                "user": {
                    "name": user.first_name or user.username,
                    "email": user.email
                },
                "total_checks": total_checks,
                "real_news": real_news,
                "fake_news": fake_news,
                "recent_activity": recent_activity
            }

            return JsonResponse(stats)

        except Exception as e:
            print("DASHBOARD ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only GET allowed"}, status=405)


@csrf_exempt
def get_public_activity(request):
    """
    Fetches latest 5 news checks globally for public display.
    """
    if request.method == "GET":
        try:
            activities = NewsHistory.objects.all().order_by("-created_at")[:5]
            data = []
            for a in activities:
                data.append({
                    "text": (a.text[:100] + "...") if a.text and len(a.text) > 100 else (a.text or ""),
                    "result": a.result,
                    "type": a.type,
                    "time": a.created_at.strftime("%H:%M %p")
                })
            return JsonResponse({"activities": data})
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
    return JsonResponse({"error": "Only GET allowed"}, status=405)


# ------------------ SIGNUP ------------------

@csrf_exempt
def signup(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body.decode("utf-8"))

            name = data.get("name")
            email = data.get("email")
            password = data.get("password")

            if not name or not email or not password:
                return JsonResponse({"error": "All fields are required"}, status=400)

            if User.objects.filter(email=email).first() is not None:
                return JsonResponse({"error": "User already exists"}, status=400)

            user = User.objects.create_user(
                username=email,
                email=email,
                password=password,
                first_name=name
            )

            # Manual Mongo Save (Credentials)
            try:
                db = get_db_handle()
                if db is not None:
                    # 1. Fix Djongo missing integer `id` issue on auth_user collection
                    auth_user_doc = db["auth_user"].find_one({"username": email})
                    if auth_user_doc and "id" not in auth_user_doc:
                        max_doc = db["auth_user"].find_one(sort=[("id", -1)])
                        new_id = (max_doc.get("id", 0) if max_doc and "id" in max_doc else 0) + 1
                        db["auth_user"].update_one(
                            {"_id": auth_user_doc["_id"]}, 
                            {"$set": {"id": new_id}}
                        )
                        print(f"DEBUG: Patched new user with explicit integer ID: {new_id}")

                    # 2. Add to external users collection used by some endpoints
                    db["users"].insert_one({
                        "username": email,
                        "email": email,
                        "password_hash": user.password,
                        "name": name,
                        "created_at": datetime.now()
                    })
                    print("DEBUG: User credentials stored in MongoDB")
            except Exception as e:
                print(f"Mongo User Save/Fix Error: {e}")

            return JsonResponse({"message": "Signup successful"})

        except Exception as e:
            import traceback
            error_trace = traceback.format_exc()
            print("SIGNUP ERROR:")
            print(error_trace)
            return JsonResponse({"error": str(e) or str(type(e)), "trace": error_trace}, status=500)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


# ------------------ LOGIN ------------------

@csrf_exempt
def login_user(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body.decode("utf-8"))

            email = data.get("email")
            password = data.get("password")

            if not email or not password:
                return JsonResponse({"error": "All fields required"}, status=400)

            user = authenticate(username=email, password=password)

            if user is None:
                return JsonResponse({"error": "Invalid credentials"}, status=400)

            # ✅ create session
            login(request, user)
            # request.session.save() # Fore session save
            print(f"DEBUG: Login successful for {user.email}. Session ID: {request.session.session_key}")

            # Sync User to Mongo on Login
            try:
                db = get_db_handle()
                if db is not None:
                    db["users"].update_one(
                        {"email": user.email},
                        {"$set": {
                            "username": user.username,
                            "email": user.email,
                            "password_hash": user.password,
                            "name": f"{user.first_name} {user.last_name}".strip(),
                            "last_login": datetime.now()
                        }},
                        upsert=True
                    )
                    print("DEBUG: User credentials synced to MongoDB on login")
            except Exception as e:
                print(f"Mongo Login Sync Error: {e}")

            return JsonResponse({
                "message": "Login successful",
                "user_id": user.id,
                "name": user.first_name,
                "email": user.email,
                "is_active": user.is_active,
                "is_admin": user.is_staff
            })

        except Exception as e:
            print("LOGIN ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


# ------------------ ADMIN PANEL ------------------

@csrf_exempt
def get_admin_dashboard_data(request):
    """
    Fetches comprehensive data for the Admin Dashboard.
    Only accessible by staff/admin users.
    """
    if request.method == "GET":
        if not request.user.is_authenticated or not request.user.is_staff:
            return JsonResponse({"error": "Unauthorized. Admin access required."}, status=403)
            
        try:
            # Stats Headers
            total_users = User.objects.count()
            total_news_checks = NewsHistory.objects.count()
            total_truth_reports = TruthReport.objects.count()
            
            # User List (All Users)
            users = User.objects.all().order_by("-date_joined")
            user_list = []
            for u in users:
                user_list.append({
                    "id": u.id,
                    "name": f"{u.first_name} {u.last_name}".strip() or u.username,
                    "email": u.email,
                    "is_admin": u.is_staff,
                    "joined": u.date_joined.strftime("%Y-%m-%d"),
                    "last_login": u.last_login.strftime("%Y-%m-%d %H:%M") if u.last_login else "Never"
                })
                
            # Recent Activity (Global - Latest 50)
            # efficient fetching without select_related for MongoDB safety
            activities = NewsHistory.objects.all().order_by("-created_at")[:50]
            print(f"DEBUG: Found {len(activities)} activities for admin dashboard")
            
            activity_log = []
            for a in activities:
                try:
                    user_name = "Anonymous"
                    if a.user_id: 
                        try:
                            if a.user:
                                user_name = a.user.email
                        except:
                            pass
                    
                    date_str = "Unknown Date"
                    if a.created_at:
                        date_str = a.created_at.strftime("%Y-%m-%d %H:%M")
                        
                    activity_log.append({
                        "id": str(a.id),
                        "user": user_name,
                        "text": (a.text[:50] + "...") if a.text and len(a.text) > 50 else (a.text or ""),
                        "result": a.result or "Unknown",
                        "type": a.type or "text",
                        "date": date_str
                    })
                except Exception as inner_e:
                    print(f"Error processing activity {a.id}: {inner_e}")
                    continue

            # Truth Reports (Latest 50)
            truth_reports = TruthReport.objects.all().order_by("-created_at")[:50]
            truth_reports_log = []
            for tr in truth_reports:
                try:
                    tr_user = "Anonymous"
                    if tr.user_id:
                        try:
                            if tr.user:
                                tr_user = tr.user.email
                        except:
                            pass
                            
                    tr_date = "Unknown"
                    if tr.created_at:
                        tr_date = tr.created_at.strftime("%Y-%m-%d")

                    truth_reports_log.append({
                        "id": str(tr.id),
                        "title": tr.title,
                        "user": tr_user,
                        "ai_prediction": tr.ai_prediction,
                        "category": tr.category,
                        "upvotes": tr.upvotes,
                        "flags": tr.flags,
                        "date": tr_date
                    })
                except Exception as e:
                    print(f"Error processing truth report {tr.id}: {e}")
                    continue

            return JsonResponse({
                "stats": {
                    "total_users": total_users,
                    "total_checks": total_news_checks,
                    "total_reports": total_truth_reports
                },
                "users": user_list,
                "activity_log": activity_log,
                "truth_reports": truth_reports_log
            })
            
        except Exception as e:
            print("ADMIN DASHBOARD ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only GET allowed"}, status=405)


# ------------------ TRUTH REPORT (COMMUNITY) ------------------

@csrf_exempt
def create_truth_report(request):
    """
    Submits a new report, runs AI prediction (ML Model), and saves it.
    """
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Unauthorized. Please login."}, status=401)
        
        try:
            data = json.loads(request.body.decode("utf-8"))
            
            title = data.get("title")
            explanation = data.get("explanation")
            category = data.get("category", "other")
            link = data.get("link", "").strip()
            if not link:
                link = None
            
            if not title or not explanation:
                return JsonResponse({"error": "Title and Explanation are required."}, status=400)
            
            # RUN AI ANALYSIS (GEMINI)
            ai_prediction = "Uncertain"
            explanation_status = "Not Evaluated"
            confidence = 0.8  # Default for Gemini analysis

            try:
                # 1. Verify the News Claim
                verdict_prompt = (
                    f"Analyze the following news claim/headline for authenticity:\n"
                    f"Headline: {title}\n\n"
                    f"Is this news 'Real News' or 'Fake News'? Reply with ONLY the verdict."
                )
                from .gemini_utils import generate_text
                verdict_raw = generate_text(verdict_prompt).strip()
                
                if "real" in verdict_raw.lower():
                    ai_prediction = "Real News"
                elif "fake" in verdict_raw.lower():
                    ai_prediction = "Fake News"
                
                # 2. Evaluate User's Explanation
                eval_prompt = (
                    f"News Claim: {title}\n"
                    f"Verdict (System Analysis): {ai_prediction}\n"
                    f"User's Reasoning: {explanation}\n\n"
                    f"Task: Determine if the User's Reasoning is logically valid and supports the Verdict. "
                    f"Instructions:\n"
                    f"- If the Reasoning provides a true fact or logical argument that contradicts a Fake claim or supports a Real claim, it is 'Correct'.\n"
                    f"- Be lenient with minor typos or informal language.\n"
                    f"- Even if the reasoning is concise (e.g., 'he is US president'), if it accurately refutes the claim, mark it 'Correct'.\n"
                    f"- Return ONLY the word 'Correct' or 'Wrong'."
                )
                eval_raw = generate_text(eval_prompt).strip()
                if "correct" in eval_raw.lower():
                    explanation_status = "Correct"
                elif "wrong" in eval_raw.lower():
                    explanation_status = "Wrong"
                else:
                    explanation_status = "Indeterminate"

            except Exception as gemi_err:
                print(f"Gemini Error in TruthReport: {gemi_err}")
                # Fallback to ML Model if Gemini fails
                if model and vectorizer:
                    text_to_analyze = f"{title} {explanation}" 
                    vec = vectorizer.transform([text_to_analyze])
                    pred = model.predict(vec)[0]
                    ai_prediction = "Real News" if pred == 1 else "Fake News"
                    explanation_status = "Analysis Partial"

            report = TruthReport.objects.create(
                user=request.user,
                title=title,
                link=link,
                category=category,
                explanation=explanation,
                ai_prediction=ai_prediction,
                explanation_status=explanation_status,
                confidence_score=confidence
            )

            return JsonResponse({
                "message": "Report submitted successfully",
                "report_id": str(report.id),
                "ai_result": ai_prediction,
                "explanation_status": explanation_status
            })

        except Exception as e:
            print("REPORT SUBMIT ERROR:", e)
            error_details = traceback.format_exc()
            print(error_details)
            # Combine type, message, and traceback for visibility in frontend alert
            full_error_msg = f"Error Type: {type(e).__name__}\nMessage: {str(e)}\n\nTraceback:\n{error_details}"
            return JsonResponse({"error": full_error_msg}, status=500)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def delete_truth_report(request, report_id):
    """
    Deletes a truth report. Only accessible by staff/admin users.
    """
    if request.method == "DELETE" or request.method == "POST":
        if not request.user.is_authenticated or not request.user.is_staff:
            return JsonResponse({"error": "Unauthorized. Admin access required."}, status=403)
            
        try:
            # Delete from Django
            report = TruthReport.objects.filter(id=report_id).first()
            if report:
                report.delete()
                
            # Manual Mongo Delete from 'truth-reports' (hyphenated)
            try:
                from .mongo_utils import get_db_handle
                from bson.objectid import ObjectId
                db = get_db_handle()
                if db is not None:
                    db["truth-reports"].delete_many({"django_id": str(report_id)})
                    try:
                        db["truth-reports"].delete_one({"_id": ObjectId(report_id)})
                    except:
                        pass
                print(f"DEBUG: Deletion of truth report {report_id} from Django and Mongo successful")
            except Exception as mongo_e:
                print(f"Manual Mongo Delete Error: {mongo_e}")

            return JsonResponse({"message": "Report deleted successfully"})
        except Exception as e:
            print("REPORT DELETE ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)
            
    return JsonResponse({"error": "Only DELETE/POST allowed"}, status=405)


@csrf_exempt
def get_truth_reports(request):
    """
    Fetches reports with sorting, filtering, and user badges.
    """
    if request.method == "GET":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Unauthorized. Please login."}, status=401)
            
        try:
            sort_by = request.GET.get("sort", "recent") 
            category = request.GET.get("category", "all")
            
            reports_query = TruthReport.objects.all()
            
            if category != "all":
                reports_query = reports_query.filter(category=category)
                
            if sort_by == "popular":
                reports_query = reports_query.order_by("-upvotes", "-created_at")
            elif sort_by == "trending":
                reports_query = reports_query.order_by("-flags", "-upvotes") 
            else:
                reports_query = reports_query.order_by("-created_at")
            
            reports_query = reports_query[:50]
            
            data = []
            for r in reports_query:
                try:
                    # ---------------- DEBUGGING ----------------
                    if not r.pk:
                        print(f"SKIPPING Report: Title='{r.title}' - REASON: No Primary Key (pk is None)")
                        continue
                        
                    # -------------------------------------------

                    # Badge Logic
                    user_report_count = TruthReport.objects.filter(user=r.user).count()
                    badge = "Community Member"
                    if user_report_count > 20:
                        badge = "Fact Checker"
                    elif user_report_count > 5:
                        badge = "Truth Contributor"
                    
                    user_interaction = None
                    if request.user.is_authenticated:
                        interaction = ReportInteraction.objects.filter(user=request.user, report=r).first()
                        if interaction:
                            user_interaction = interaction.interaction_type
                    
                    comments = []
                    # Wrap related manager access in try/except specifically
                    try:
                        for c in r.comments.all().order_by("-created_at")[:5]:
                            comments.append({
                                "user": c.user.username,
                                "text": c.text,
                                "date": c.created_at.strftime("%Y-%m-%d %H:%M")
                            })
                    except Exception as rel_err:
                        print(f"Warning: Could not fetch comments for report {r.pk}: {rel_err}")

                    data.append({
                        "id": str(r.id),
                        "title": r.title,
                        "link": r.link,
                        "category": r.category,
                        "explanation": r.explanation,
                        "ai_prediction": r.ai_prediction,
                        "explanation_status": r.explanation_status,
                        "confidence": f"{r.confidence_score*100:.1f}%",
                        "upvotes": r.upvotes,
                        "flags": r.flags,
                        "user": r.user.username if r.user else "Anonymous",
                        "user_badge": badge,
                        "date": r.created_at.strftime("%Y-%m-%d"),
                        "user_interaction": user_interaction,
                        "comments": comments
                    })
                except Exception as inner_e:
                    print(f"Error processing report item {getattr(r, 'id', 'Unknown')}: {inner_e}")
                    continue
                
            return JsonResponse({"reports": data})
            
        except Exception as e:
            print("GET REPORTS ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only GET allowed"}, status=405)


@csrf_exempt
def interact_with_report(request):
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Unauthorized"}, status=401)
            
        try:
            data = json.loads(request.body.decode("utf-8"))
            report_id = data.get("report_id")
            action = data.get("action") 
            
            if not report_id or not action:
                return JsonResponse({"error": "Missing data"}, status=400)
                
            report = TruthReport.objects.get(id=report_id)
            
            existing = ReportInteraction.objects.filter(user=request.user, report=report).first()
            
            if existing:
                if existing.interaction_type == action:
                    # Same action again => toggle off (remove interaction)
                    existing.delete()
                    if action == "upvote":
                        report.upvotes = max(0, report.upvotes - 1)
                    elif action == "flag":
                        report.flags = max(0, report.flags - 1)
                    report.save()
                    return JsonResponse({"message": "Interaction removed", "upvotes": report.upvotes, "flags": report.flags})
                else:
                    # Different action => undo old action, apply new one
                    old_action = existing.interaction_type
                    if old_action == "upvote":
                        report.upvotes = max(0, report.upvotes - 1)
                    elif old_action == "flag":
                        report.flags = max(0, report.flags - 1)
                    existing.interaction_type = action
                    existing.save()
                    if action == "upvote":
                        report.upvotes += 1
                    elif action == "flag":
                        report.flags += 1
                    report.save()
                    return JsonResponse({"message": "Interaction updated", "upvotes": report.upvotes, "flags": report.flags})
            
            ReportInteraction.objects.create(
                user=request.user,
                report=report,
                interaction_type=action
            )
            
            if action == "upvote":
                report.upvotes += 1
            elif action == "flag":
                report.flags += 1
            report.save()
            
            return JsonResponse({"message": "Interaction added", "upvotes": report.upvotes, "flags": report.flags})

        except ObjectDoesNotExist:
             return JsonResponse({"error": "Report not found"}, status=404)
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
            
    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def add_report_comment(request):
    if request.method == "POST":
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Unauthorized"}, status=401)
            
        try:
            data = json.loads(request.body.decode("utf-8"))
            report_id = data.get("report_id")
            text = data.get("text")
            
            if not report_id or not text:
                return JsonResponse({"error": "Missing data"}, status=400)
                
            report = TruthReport.objects.get(id=report_id)
            
            comment = ReportComment.objects.create(
                user=request.user,
                report=report,
                text=text
            )
            
            return JsonResponse({
                "message": "Comment added",
                "comment": {
                    "user": request.user.username,
                    "text": comment.text,
                    "date": comment.created_at.strftime("%Y-%m-%d %H:%M")
                }
            })
            
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
            
    return JsonResponse({"error": "Only POST allowed"}, status=405)


# ------------------ INFOSHIELD NOTIFICATIONS ------------------

@csrf_exempt
def get_infoshield_updates(request):
    """
    Fetches filtered InfoShield updates.
    If no updates exist for today, it simulates a fetch/generation process.
    """
    if request.method == "GET":
        try:
            # 1. Check for stale data (simulate daily update)
            today = timezone.now().date()
            today_start = timezone.make_aware(datetime.combine(today, time.min))
            tomorrow_start = today_start + timedelta(days=1)
            
            # Count updates from today using range (Djongo safe)
            updates_count = InfoShieldUpdate.objects.filter(created_at__range=(today_start, tomorrow_start)).count()
            print(f"DEBUG: InfoShield daily check. Today: {today}. Count in DB: {updates_count}")
            
            if updates_count == 0:
                print("DEBUG: Zero updates for today. Starting generation...")
                _generate_mock_updates()
            
            # Fetch ALL to ensure something is displayed if daily check fails
            updates_all = InfoShieldUpdate.objects.all().order_by("-is_urgent", "-created_at")
            print(f"DEBUG: Total updates in DB after check: {updates_all.count()}")
            
            # 2. Filter
            region = request.GET.get("region", "All")
            category = request.GET.get("category", "All")

            updates = InfoShieldUpdate.objects.all().order_by("-is_urgent", "-created_at")
            
            if region != "All":
                updates = updates.filter(region__icontains=region)
            if category != "All":
                updates = updates.filter(category__icontains=category)
            
            data = []
            for u in updates:
                data.append({
                    "id": str(u.id),
                    "title": u.title,
                    "description": u.description,
                    "category": u.category,
                    "region": u.region,
                    "source": u.source,
                    "date": u.created_at.strftime("%Y-%m-%d"),
                    "deadline": u.deadline.strftime("%Y-%m-%d") if u.deadline else None,
                    "is_notification": u.is_notification,
                    "is_urgent": u.is_urgent,
                    "verified": u.verified_source
                })
            
            return JsonResponse({"updates": data, "last_updated": timezone.now().strftime("%Y-%m-%d %H:%M")})
        except Exception as e:
            print("INFOSHIELD ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)
            
    return JsonResponse({"error": "Only GET allowed"}, status=405)


def _generate_mock_updates():
    """
    Fetches REAL updates from Google News RSS.
    Tries today's news first (1d), then broadens to 7d if needed to ensure volume.
    """
    categories_configs = [
        {"query": "government+schemes+india", "cat": "Government Scheme"},
        {"query": "scholarships+india", "cat": "Scholarship"},
        {"query": "entrance+exams+india+results+admit+card", "cat": "Exam"},
        {"query": "education+announcement+india", "cat": "Education"},
        {"query": "public+notices+india+alerts", "cat": "Public Announcement"}
    ]
    
    total_fetched = 0
    
    for config in categories_configs:
        # Try today's news (when:1d)
        query = f"{config['query']}+when:1d"
        success = _fetch_rss_to_db(query, config['cat'])
        
        # If no today's news, try recent news (when:7d) to ensure the board isn't empty
        if not success:
            query_broad = f"{config['query']}+when:7d"
            _fetch_rss_to_db(query_broad, config['cat'], limit=3)
            total_fetched += 3 # Approx
        else:
            total_fetched += 5

    print(f"DEBUG: Daily sync completed. Total potential points added: {total_fetched}")
    
    # If nothing was fetched at all, use hardcoded fallback data
    if total_fetched == 0:
        _generate_fallback_updates()

def _fetch_rss_to_db(query, default_category, limit=5):
    """Helper to fetch from RSS and save to DB."""
    try:
        rss_url = f"https://news.google.com/rss/search?q={query}&hl=en-IN&gl=IN&ceid=IN:en"
        response = requests.get(rss_url, timeout=5)
        if response.status_code != 200:
            return False
            
        root = ET.fromstring(response.content)
        items = root.findall(".//item")[:limit]
        
        if not items:
            return False
            
        count = 0
        for item in items:
            title = item.find("title").text if item.find("title") is not None else "No Title"
            link = item.find("link").text if item.find("link") is not None else ""
            pub_date = item.find("pubDate").text if item.find("pubDate") is not None else ""
            source_elem = item.find("source")
            source = source_elem.text if source_elem is not None else "Google News"
            
            raw_desc = item.find("description").text if item.find("description") is not None else ""
            # Basic HTML stripping and "Read More" phrase removal
            import re
            clean_desc = re.sub('<[^<]+?>', '', raw_desc) if raw_desc else ""
            
            # Remove common "read more" artifacts from RSS snippets
            read_more_patterns = [
                r'Click here to read more',
                r'Read more at.*',
                r'Read more.*',
                r'Continue reading.*',
                r'Click to read more',
                r'Click to.*',
                r'Click here.*',
                r'Visit site for.*',
                r'Full coverage on Google News',
                r'\.\.\. more',
                r'\[\.\.\.\]'
            ]
            for pattern in read_more_patterns:
                clean_desc = re.sub(pattern, '', clean_desc, flags=re.IGNORECASE).strip()
            
            # Deduplication
            if InfoShieldUpdate.objects.filter(title=title[:250]).first() is not None:
                continue

            # Categorize
            category = default_category
            region = "National"
            title_lower = title.lower()
            
            # Refine region
            regions = ["Karnataka", "Tamil Nadu", "Maharashtra", "Delhi", "Kerala", "Andhra", "Telangana", "Uttar Pradesh", "Bihar", "Gujarat", "Rajasthan", "West Bengal", "Punjab", "Haryana", "Odisha", "Assam"]
            for r in regions:
                if r.lower() in title_lower:
                    region = r
                    break
            
            # Create entry
            InfoShieldUpdate.objects.create(
                title=title[:250],
                description=clean_desc if len(clean_desc) > 20 else f"Critical announcement regarding {title}. Official verification confirms this as a legitimate internal report within the {category} category.",
                category=category,
                region=region,
                source=source,
                url=link,
                is_urgent=any(k in title_lower for k in ["alert", "warning", "deadline", "last date", "breaking", "important", "urgent", "official"]),
                verified_source=True
            )
            count += 1
        return count > 0
    except Exception as e:
        print(f"Sync Error for {query}: {e}")
        return False


def _generate_fallback_updates():
    """Inserts mock InfoShield data when RSS fetch fails or returns nothing."""
    try:
        samples = [
            {"title": "PM Vishwakarma Scheme Application Open", "cat": "Government Scheme", "reg": "National", "src": "Ministry of MSME", "urg": False},
            {"title": "State Scholarship for Minority Students 2026", "cat": "Scholarship", "reg": "Karnataka", "src": "Dept of Minority Welfare", "urg": True, "deadline": 15},
            {"title": "JEE Main 2026 Phase 2 Admit Card Released", "cat": "Exam", "reg": "National", "src": "NTA Official", "urg": True, "deadline": 3},
            {"title": "Free Laptop Distribution Scheme Clarification", "cat": "Public Announcement", "reg": "Tamil Nadu", "src": "TN Govt Press Release", "urg": True},
            {"title": "New guidelines for CBSE Class 10 Board Exams", "cat": "Education", "reg": "National", "src": "CBSE", "urg": False},
            {"title": "Mahadbt Farmer Loan Waiver Status Update", "cat": "Government Scheme", "reg": "Maharashtra", "src": "MahaDBT", "urg": False},
            {"title": "Warning: Fake Recruitment for Railway Police", "cat": "Public Announcement", "reg": "National", "src": "PIB Fact Check", "urg": True},
            {"title": "PhD Entrance Test Postponed", "cat": "Exam", "reg": "Delhi", "src": "Delhi University", "urg": False}
        ]
        
        for s in samples:
            # Check for dupes in fallback too
            if InfoShieldUpdate.objects.filter(title=s["title"]).first() is not None:
                continue

            deadline_date = None
            if "deadline" in s:
                 deadline_date = date.today() + timedelta(days=s["deadline"])
                 
            title_safe = s["title"][:250]
            InfoShieldUpdate.objects.create(
                title=title_safe,
                description=f"Official update regarding {s['title']}. Please visit the official website for more details. Application/Verification logic has been updated as of today.",
                category=s['cat'],
                region=s['reg'],
                source=s['src'],
                url="https://pib.gov.in",
                deadline=deadline_date,
                is_urgent=s['urg'],
                verified_source=True
            )
        print("DEBUG: Generated fallback InfoShield updates.")
    except Exception as e:
        print("ERROR generating fallback updates:", e)

# ------------------ QR VERIFICATION ------------------

@csrf_exempt
def get_verification_details(request, verification_id):
    """
    Fetches details for a specific verification ID (NewsHistory entry).
    Publicly accessible for QR code verification.
    """
    if request.method == "GET":
        try:
            print(f"DEBUG: Verification request for ID: {verification_id}")
            
            entry = None
            # Try to find the entry by ID
            try:
                # For MongoDB with Djongo, try ObjectId conversion
                from bson import ObjectId
                try:
                    # Try as ObjectId first (MongoDB)
                    obj_id = ObjectId(verification_id)
                    entry = NewsHistory.objects.get(pk=obj_id)
                    print(f"DEBUG: Found entry with ObjectId: {obj_id}")
                except Exception as e1:
                    # Try as string (fallback)
                    try:
                        entry = NewsHistory.objects.get(pk=verification_id)
                        print(f"DEBUG: Found entry with string ID: {verification_id}")
                    except Exception as e2:
                        pass
            except Exception:
                pass

            # Fallback to direct PyMongo query if Djongo failed
            if not entry:
                try:
                    from .mongo_utils import get_db_handle
                    from bson import ObjectId
                    db = get_db_handle()
                    if db is not None:
                        raw_doc = db["news_history"].find_one({"_id": ObjectId(verification_id)})
                        if raw_doc:
                            print(f"DEBUG: Found document directly via PyMongo for ID {verification_id}")
                            
                            # Fetch user details separately if user_id exists
                            user_name = "Anonymous"
                            if "user_id" in raw_doc and raw_doc["user_id"]:
                                try:
                                    user_doc = User.objects.get(id=raw_doc["user_id"])
                                    user_name = user_doc.username
                                except:
                                    pass
                                    
                            # Mask the username
                            masked_user = "Anonymous"
                            if "@" in user_name:
                                parts = user_name.split("@")
                                if len(parts[0]) > 2:
                                    masked_user = f"{parts[0][:2]}***@{parts[1]}"
                                else:
                                    masked_user = f"{parts[0]}***@{parts[1]}"
                                    
                            data = {
                                "id": str(raw_doc["_id"]),
                                "text": raw_doc.get("text", raw_doc.get("content", "")),
                                "result": raw_doc.get("result", "Unknown"),
                                "analysis": raw_doc.get("detailed_analysis", "No detailed analysis available."),
                                "type": raw_doc.get("type", "text"),
                                "date": raw_doc.get("created_at").strftime("%Y-%m-%d %H:%M:%S") if "created_at" in raw_doc else "Unknown Data",
                                "verified_by": masked_user
                            }
                            print(f"DEBUG: Successfully returning verification data via PyMongo for ID: {verification_id}")
                            return JsonResponse(data)
                except Exception as mongo_err:
                    print(f"DEBUG: Direct PyMongo fallback failed: {mongo_err}")
                    pass

            # If entry still missing, return error
            if not entry:
                print(f"ERROR: No NewsHistory record found for ID: {verification_id}")
                return JsonResponse({"error": "Verification record not found"}, status=404)

            # Construct response (from Django ORM)
            user_name = "Anonymous"
            if entry.user:
                user_name = entry.user.username
            
            # Mask the username for privacy (e.g. j***n@example.com)
            masked_user = "Anonymous"
            if entry.user and "@" in user_name:
                parts = user_name.split("@")
                if len(parts[0]) > 2:
                    masked_user = f"{parts[0][:2]}***@{parts[1]}"
                else:
                    masked_user = f"{parts[0]}***@{parts[1]}"

            data = {
                "id": str(entry.id),
                "text": entry.text,
                "result": entry.result,
                "analysis": entry.detailed_analysis,
                "type": entry.type,
                "date": entry.created_at.strftime("%Y-%m-%d %H:%M:%S"),
                "verified_by": masked_user
            }
            
            print(f"DEBUG: Successfully returning verification data for ID: {verification_id}")
            return JsonResponse(data)

        except Exception as e:
            print(f"VERIFICATION ERROR: {type(e).__name__}: {e}")
            import traceback
            traceback.print_exc()
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only GET allowed"}, status=405)


@csrf_exempt
def submit_feedback(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body.decode("utf-8"))
            news_id = data.get("news_id")
            rating = data.get("rating")
            comment = data.get("comment", "")

            if not news_id or rating is None:
                return JsonResponse({"error": "Missing news_id or rating"}, status=400)

            try:
                from bson import ObjectId
                entry = NewsHistory.objects.get(pk=ObjectId(news_id))
            except:
                entry = NewsHistory.objects.get(pk=news_id)

            Feedback.objects.create(
                user=request.user if request.user.is_authenticated else None,
                news_history=entry,
                rating=int(rating),
                comment=comment
            )

            return JsonResponse({"message": "Feedback submitted successfully"})

        except NewsHistory.DoesNotExist:
            return JsonResponse({"error": "News record not found"}, status=404)
        except Exception as e:
            print("FEEDBACK ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def admin_delete_item(request):
    """
    Centralized deletion endpoint for Admins/Staff.
    Allows deleting Users, News History, Truth Reports, InfoShield updates, etc.
    """
    if request.method == "POST":
        if not request.user.is_authenticated or not request.user.is_staff:
            return JsonResponse({"error": "Unauthorized. Admin access required."}, status=403)
            
        try:
            data = json.loads(request.body.decode("utf-8"))
            model_type = data.get("type")
            item_id = data.get("id")
            
            if not model_type or not item_id:
                return JsonResponse({"error": "Missing item type or ID"}, status=400)

            print(f"DEBUG: Admin Deletion Request - Type: {model_type}, ID: {item_id}")

            if model_type == "user":
                if str(request.user.id) == str(item_id):
                    return JsonResponse({"error": "You cannot delete your own account."}, status=400)
                User.objects.filter(id=item_id).delete()

            elif model_type == "history":
                try:
                    from bson import ObjectId
                    NewsHistory.objects.filter(_id=ObjectId(item_id)).delete()
                except:
                    NewsHistory.objects.filter(pk=item_id).delete()

            elif model_type == "report":
                report = TruthReport.objects.filter(id=item_id).first()
                if report:
                    report.delete()
                # Manual Mongo cleanup
                try:
                    from .mongo_utils import get_db_handle
                    from bson import ObjectId
                    db = get_db_handle()
                    if db is not None:
                        db["truth-reports"].delete_many({"django_id": str(item_id)})
                        try: db["truth-reports"].delete_one({"_id": ObjectId(item_id)})
                        except: pass
                except: pass

            elif model_type == "infoshield":
                InfoShieldUpdate.objects.filter(id=item_id).delete()

            elif model_type == "feedback":
                Feedback.objects.filter(id=item_id).delete()

            else:
                return JsonResponse({"error": f"Invalid model type: {model_type}"}, status=400)

            return JsonResponse({"message": f"Successfully deleted {model_type} record"})
            
        except Exception as e:
            print(f"ADMIN DELETE ERROR: {e}")
            return JsonResponse({"error": str(e)}, status=500)
            
    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def newspaper_voice_summary(request):
    """
    Handles newspaper image upload, OCR, and summarization.
    """
    if request.method == "POST":
        try:
            image_file = request.FILES.get("image")
            if not image_file:
                return JsonResponse({"error": "No image uploaded"}, status=400)

            from .gemini_utils import summarize_newspaper_image
            summary = summarize_newspaper_image(image_file)
            
            return JsonResponse({"summary": summary})
        except Exception as e:
            print("NEWSPAPER VOICE ERROR:", e)
            return JsonResponse({"error": str(e)}, status=500)
            
    return JsonResponse({"error": "Only POST allowed"}, status=405)


@csrf_exempt
def health_check(request):
    """
    Simple health check endpoint that returns OK.
    """
    if request.method == "GET":
        return JsonResponse({"status": "OK", "service": "NewsXpose Backend"})
    return JsonResponse({"error": "Only GET allowed"}, status=405)
