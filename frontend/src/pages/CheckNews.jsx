import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import QRCode from "react-qr-code";
import ShareResult from "../components/ShareResult";
import MisinformationAwareness from "../components/MisinformationAwareness";
import { getBaseUrl } from "../utils/getBaseUrl";
import { API_BASE_URL } from "../config/api";
import FeedbackForm from "../components/FeedbackForm";

// Strips markdown formatting from verification responses (e.g. **bold**, ##heading, `code`)
function stripMarkdown(text) {
  if (!text) return text;
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")   // **bold**
    .replace(/\*(.*?)\*/g, "$1")        // *italic*
    .replace(/#{1,6}\s*/g, "")          // ## headings
    .replace(/`{1,3}(.*?)`{1,3}/g, "$1") // `code`
    .replace(/^\s*[-*+]\s+/gm, "")     // bullet points
    .trim();
}

// Step-by-step loading messages shown during analysis
const LOADING_STEPS = [
  { icon: "📋", label: "Preparing your content..." },
  { icon: "🔍", label: "Scanning for patterns..." },
  { icon: "🧠", label: "Running verification analysis..." },
  { icon: "📊", label: "Generating detailed report..." },
  { icon: "💾", label: "Finalising results..." },
];

function LoadingOverlay({ tab }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const stepRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    // Advance steps roughly every 4 seconds (but stay on last step once there)
    stepRef.current = setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, LOADING_STEPS.length - 1));
    }, 4000);

    // Count elapsed seconds
    timerRef.current = setInterval(() => {
      setElapsed((s) => s + 1);
    }, 1000);

    return () => {
      clearInterval(stepRef.current);
      clearInterval(timerRef.current);
    };
  }, []);

  const current = LOADING_STEPS[stepIndex];

  return (
    <div className="card-modern p-8 mb-12 border-2 border-[#E0C7B2] bg-gradient-to-br from-[#FDF6F0] to-[#F5E6DA]">
      <div className="flex flex-col items-center text-center py-4">
        {/* Spinning ring */}
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 border-4 border-[#E07A3F]/20 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-[#E07A3F] rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-3xl animate-bounce">
            {current.icon}
          </div>
        </div>

        <h3 className="text-xl font-bold text-[#6B3E2E] mb-2 animate-pulse">
          {current.label}
        </h3>
        <p className="text-[#8B4513]/60 text-sm font-medium">
          Detailed analysis usually takes 10-15 seconds • {elapsed}s elapsed
        </p>

        {/* Progress Dots */}
        <div className="flex gap-2 mt-8">
          {LOADING_STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${i <= stepIndex ? "w-8 bg-[#E07A3F]" : "w-2 bg-[#E07A3F]/20"
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CheckNews() {
  const [tab, setTab] = useState("text");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [verificationId, setVerificationId] = useState(null);
  // geminiError: null | "QUOTA_EXCEEDED" | "API_KEY_INVALID" | "GEMINI_ERROR"
  const [geminiError, setGeminiError] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login?redirect=/check");
    }
  }, [navigate]);

  const handleInput = async () => {
    setLoading(true);
    setResult("");
    setAnalysis("");
    setVerificationId(null);
    setGeminiError(null);


    // 120-second client-side safety timeout (extra padding for slow local Ollama engine fallback)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120000);

    try {
      let res;
      if (tab === "text") {
        res = await fetch(`${API_BASE_URL}/api/analyze/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "text", content: text }),
          signal: controller.signal,
          credentials: "include"
        });
      } else if (tab === "url") {
        res = await fetch(`${API_BASE_URL}/api/analyze/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: "url", content: url }),
          signal: controller.signal,
          credentials: "include"
        });
      } else {
        const formData = new FormData();
        formData.append("image", image);
        res = await fetch(`${API_BASE_URL}/api/analyze/`, {
          method: "POST",
          body: formData,
          signal: controller.signal,
          credentials: "include"
        });
      }

      clearTimeout(timeoutId);
      const data = await res.json();

      if (res.ok) {
        setResult(data.result);
        setAnalysis(stripMarkdown(data.detailed_analysis || data.analysis || "Analysis complete."));
        setVerificationId(data.id);

        // Show feedback modal after 8 seconds
        setTimeout(() => setShowFeedback(true), 8000);
      } else {
        // Handle specific API errors
        if (data.error_code) {
          setGeminiError(data.error_code);
        } else {
          setResult("Verification Failed");
          setAnalysis(`Error: ${data.message || data.error || "Unknown error occurred"}`);
        }
      }
    } catch (err) {
      setResult("Server Timeout");
      if (err.name === 'AbortError') {
        setAnalysis("The search took longer than 60 seconds and timed out. The verification engine is currently experiencing high load. Please try again.");
      } else {
        setAnalysis(`Connection Error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const clearInput = () => {
    setText("");
    setUrl("");
    setImage(null);
    setImagePreview(null);
    setResult("");
    setAnalysis("");
    setVerificationId(null);
    setGeminiError(null);
  };

  return (
    <div className="container-custom spacing-section animate-fade-in">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="hero-title mb-6">Verify <span className="text-gradient">Information</span></h1>
        <p className="text-[#475569] text-xl font-medium">Verify cross-platform content using our advanced intelligence engines.</p>
      </div>

      {/* Interface Toggle */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#FDF6F0] p-1.5 rounded-2xl border border-[#E0C7B2] shadow-sm flex">
          {[
            { id: "text", label: "Text Analysis", icon: "📝" },
            { id: "url", label: "URL Scan", icon: "🔗" },
            { id: "image", label: "Image Vision", icon: "🖼️" }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); clearInput(); }}
              className={`px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${tab === t.id
                ? "bg-gradient-to-r from-[#6B3E2E] to-[#B66A3C] text-white shadow-lg shadow-[#6B3E2E]/20"
                : "text-[#6B3E2E] hover:bg-[#FFE4D6]"
                }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Card */}
      {!loading && !result && !geminiError && (
        <div className="card-modern p-10 animate-slide-up bg-white">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-[#6B3E2E] mb-2">Input Content</h3>
            <p className="text-[#8B4513]/60 text-sm">Submit information for multi-layered verification processing.</p>
          </div>

          <div className="space-y-6">
            {tab === "text" && (
              <textarea
                className="w-full h-48 bg-[#FDF6F0] border border-[#E0C7B2] rounded-2xl p-6 outline-none focus:ring-2 focus:ring-[#E07A3F]/20 focus:border-[#E07A3F] transition-all text-[#1E1E1E] text-base font-medium placeholder-[#BCA89F]"
                placeholder="Paste news content, social media posts, or statements here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            )}

            {tab === "url" && (
              <input
                type="url"
                className="w-full bg-[#FDF6F0] border border-[#E0C7B2] rounded-2xl p-6 outline-none focus:ring-2 focus:ring-[#E07A3F]/20 focus:border-[#E07A3F] transition-all text-[#1E1E1E] text-base font-medium placeholder-[#BCA89F]"
                placeholder="Enter full website URL (e.g., https://example.com/news/123)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            )}

            {tab === "image" && (
              <div className="flex flex-col items-center gap-6">
                <div
                  className="w-full h-64 border-4 border-dashed border-[#E0C7B2] bg-[#FDF6F0] rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all hover:border-[#E07A3F] hover:bg-[#FFE4D6] relative overflow-hidden group"
                  onClick={() => document.getElementById("img-upload").click()}
                >
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                  ) : (
                    <div className="text-center group-hover:scale-110 transition-transform">
                      <div className="text-5xl mb-4">📸</div>
                      <p className="text-[#6B3E2E] font-bold">Select or Drag Image</p>
                      <p className="text-[#8B4513]/50 text-xs mt-1">Supports JPG, PNG, WEBP</p>
                    </div>
                  )}
                  <input
                    id="img-upload"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        setImage(file);
                        setImagePreview(URL.createObjectURL(file));
                      }
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button
                onClick={handleInput}
                disabled={tab === "text" ? !text.trim() : tab === "url" ? !url.trim() : !image}
                className="btn btn-primary flex-1 py-4 text-base font-bold shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all disabled:opacity-50 disabled:scale-100"
              >
                Start Intelligence Scan
              </button>
              <button
                onClick={clearInput}
                className="btn btn-secondary px-10 py-4 font-bold"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && <LoadingOverlay tab={tab} />}

      {/* Gemini Error State */}
      {geminiError && (
        <div className="card-modern p-12 text-center animate-scale-in border-2 border-red-100 bg-red-50/30">
          <div className="text-6xl mb-6">🚫</div>
          <h2 className="text-2xl font-black text-red-700 mb-4 uppercase tracking-tighter">
            Intelligence Engine Unavailable
          </h2>
          <p className="text-neutral-600 max-w-lg mx-auto mb-8 font-medium leading-relaxed">
            {geminiError === "QUOTA_EXCEEDED"
              ? "We have reached our verification limit for today. Please check back later."
              : geminiError === "API_KEY_INVALID"
                ? "Verification system integration error. Administrators have been notified."
                : "The verification node encountered a technical hurdle. Please try again."}
          </p>
          <button
            onClick={clearInput}
            className="btn btn-primary bg-neutral-900 border-none px-12 py-4"
          >
            Return to Interface
          </button>
        </div>
      )}

      {/* Result Card */}
      {!loading && result && (
        <div className={`card-modern p-10 md:p-14 animate-scale-in mb-16 border-2 ${result.toLowerCase().includes("real") ? "border-success/30 bg-success/5" : "border-danger/30 bg-danger/5"
          }`}>
          <div className="flex flex-col lg:flex-row justify-between items-start gap-16">
            <div className="flex-1 max-w-xl">
              <div className="flex items-center gap-2.5 mb-6">
                <div className={`w-2 h-2 rounded-full animate-pulse ${result.toLowerCase().includes("real") ? "bg-success" : "bg-danger"
                  }`}></div>
                <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${result.toLowerCase().includes("real") ? "text-success" : "text-danger"
                  }`}>Verified Result</span>
              </div>

              <h2 className="text-4xl font-black text-neutral-900 mb-8 tracking-tight">
                {result}
              </h2>

              <div className="prose max-w-none">
                <p className="text-neutral-700 text-lg leading-[1.8] whitespace-pre-line font-medium border-l-4 border-current pl-8 italic bg-white/40 py-6 rounded-r-2xl shadow-sm">
                  {analysis}
                </p>
              </div>
            </div>

            {/* Sidebar with wider width for spaciousness */}
            <div className="w-full lg:w-[360px] shrink-0 space-y-6">
              <ShareResult
                result={result}
                text={tab === "text" ? text : tab === "url" ? url : "Image Analysis"}
                verificationId={verificationId}
                notify={setNotification}
              />

              {verificationId && (
                <div className="bg-[#FDF6F0]/80 p-8 rounded-2xl shadow-sm border border-[#E0C7B2]/40 flex flex-col items-center">
                  <p className="text-[10px] font-black text-[#A07868] uppercase tracking-[0.3em] mb-6">
                    Proof Registry
                  </p>
                  <div className="bg-white p-4 rounded-xl shadow-inner border border-[#FFE4D6]">
                    <QRCode
                      size={160}
                      style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                      value={`${getBaseUrl()}/verify/${verificationId}`}
                      viewBox={`0 0 256 256`}
                    />
                  </div>
                  <Link
                    to={`/verify/${verificationId}`}
                    target="_blank"
                    className="mt-6 text-xs font-bold text-primary-600 hover:text-primary-700 underline flex items-center gap-1.5 group"
                  >
                    Official Certificate <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Awareness Section */}
      <div className="pt-20 border-t border-[#E8CFC0]">
        <MisinformationAwareness />
      </div>

      {/* Feedback Modal Overlay */}
      {showFeedback && (
        <FeedbackForm
          newsId={verificationId}
          onClose={() => setShowFeedback(false)}
        />
      )}

      {/* Professional Toast Notification */}
      {notification && (
        <div className={`fixed bottom-8 right-8 z-[300] flex items-center gap-4 p-5 rounded-2xl shadow-2xl border animate-slide-up max-w-md ${notification.type === 'success' ? "bg-[#FDF6F0] border-success/30 text-success" : "bg-red-50 border-red-200 text-red-700"
          }`}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${notification.type === 'success' ? "bg-success/10" : "bg-red-100"
            }`}>
            {notification.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              {notification.type === 'success' ? 'Info' : 'Error'}
            </h4>
            <p className="text-neutral-600 text-xs leading-relaxed">
              {notification.message}
            </p>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="p-2 hover:bg-neutral-200/50 rounded-full transition-colors text-neutral-400"
          >
            <FaTimes size={14} />
          </button>
          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 h-1 bg-current opacity-20 animate-loading-bar" style={{ width: '100%' }}></div>
        </div>
      )}
    </div>
  );
}
