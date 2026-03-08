from django.db import models
from django.contrib.auth.models import User
from djongo import models as djongo_models


class NewsHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    text = models.TextField()
    result = models.CharField(max_length=20)
    detailed_analysis = models.TextField(null=True, blank=True)
    type = models.CharField(max_length=50, default="text")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'news_history'

    def __str__(self):
        username = self.user.username if self.user else "Anonymous"
        return f"{username} - {self.result}"


class TruthReport(models.Model):
    CATEGORY_CHOICES = [
        ('politics', 'Politics'),
        ('health', 'Health'),
        ('technology', 'Technology'),
        ('entertainment', 'Entertainment'),
        ('finance', 'Finance'),
        ('other', 'Other'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    link = models.URLField(blank=True, null=True)
    # Using TextField or URL for image storage path/link for simplicity in MVP
    image_url = models.CharField(max_length=500, blank=True, null=True) 
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='other')
    explanation = models.TextField()
    
    # AI Analysis Results
    ai_prediction = models.CharField(max_length=50) # Real / Fake
    explanation_status = models.CharField(max_length=100, null=True, blank=True) # "Correct" / "Wrong"
    confidence_score = models.FloatField(default=0.0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    # Engagement Counters (denormalized for simple sorting)
    upvotes = models.IntegerField(default=0)
    flags = models.IntegerField(default=0) # Suspicious flags
    
    class Meta:
        db_table = 'truth_reports'

    def __str__(self):
        return f"{self.title} - {self.user.username}"


class ReportInteraction(models.Model):
    INTERACTION_CHOICES = [
        ('upvote', 'Upvote'),
        ('flag', 'Flag Suspicious'),
        ('credible', 'Mark Credible'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    report = models.ForeignKey(TruthReport, on_delete=models.CASCADE, related_name='interactions')
    interaction_type = models.CharField(max_length=20, choices=INTERACTION_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'report', 'interaction_type')
        db_table = 'report_interactions'


class ReportComment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    report = models.ForeignKey(TruthReport, on_delete=models.CASCADE, related_name='comments')
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'report_comments'


class InfoShieldUpdate(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    category = models.CharField(max_length=100)  # Government Scheme, Education, Scholarship, Exam, etc.
    region = models.CharField(max_length=100)     # State or National
    source = models.CharField(max_length=255)     # e.g., "Ministry of Education"
    url = models.URLField(blank=True, null=True)
    deadline = models.DateField(null=True, blank=True)
    is_notification = models.BooleanField(default=False) # Notification vs Scheme
    is_urgent = models.BooleanField(default=False)
    verified_source = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'infoshield_updates'

    def __str__(self):
        return f"{self.title} ({self.region})"


class Feedback(models.Model):
    RATING_CHOICES = [
        (1, '1'),
        (2, '2'),
        (3, '3'),
        (4, '4'),
        (5, '5'),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    news_history = models.ForeignKey(NewsHistory, on_delete=models.CASCADE, related_name='feedbacks')
    rating = models.IntegerField(choices=RATING_CHOICES)
    comment = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'user_feedback'

    def __str__(self):
        return f"Feedback for {self.news_history.id} - {self.rating}"

# --- PATCH FOR DJONGO AUTO-INCREMENT BUG ---
from django.db.models.signals import post_save
from django.dispatch import receiver
from bson import ObjectId

@receiver(post_save)
def enforce_integer_id(sender, instance, created, **kwargs):
    """
    Global signal to catch any new object inserted via Django/Djongo.
    If it's created but missing an integer 'id' in MongoDB, we manually
    insert an auto-incremented integer 'id' to prevent the Django .save() crashes.
    """
    if not created:
        return
        
    try:
        from newschecker.mongo_utils import get_db_handle
        db = get_db_handle()
        if db is None: return
        
        table_name = sender._meta.db_table
        pk_val = instance.pk
        
        if not pk_val: return
        
        # Determine if it's an ObjectId string
        if isinstance(pk_val, str) and len(pk_val) == 24:
            query = {"_id": ObjectId(pk_val)}
        elif isinstance(pk_val, ObjectId):
            query = {"_id": pk_val}
        else:
            return # Probably already an integer
            
        doc = db[table_name].find_one(query)
        # If document exists and lacks an 'id' integer...
        if doc and "id" not in doc:
            max_doc = db[table_name].find_one(sort=[("id", -1)])
            new_id = (max_doc.get("id", 0) if max_doc and "id" in max_doc else 0) + 1
            db[table_name].update_one(query, {"$set": {"id": new_id}})
            
            try:
                # Dynamically set the instance attribute so it's instantly usable!
                instance.id = new_id
            except:
                pass
    except Exception as e:
        print(f"Signal enforcement of Int ID failed for {sender.__name__}: {e}")

