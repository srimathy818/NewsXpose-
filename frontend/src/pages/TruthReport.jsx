import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReportCard from "../components/ReportCard";
import { FaPlus, FaFilter, FaTimes, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { API_BASE_URL } from "../config/api";

export default function TruthReport() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Filters
    const [sortBy, setSortBy] = useState("recent");
    const [category, setCategory] = useState("all");

    // Form
    const [formData, setFormData] = useState({
        title: "", explanation: "", link: "", category: "other"
    });
    const [submitting, setSubmitting] = useState(false);
    const [notification, setNotification] = useState(null); // { message, type: 'success' | 'error' }
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [lastReport, setLastReport] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        if (!isLoggedIn) {
            navigate("/login?redirect=/truth-report");
            return;
        }
        fetchReports();
    }, [sortBy, category, navigate]);

    const fetchReports = async () => {
        setLoading(true);
        
        try {
            const res = await fetch(`${API_BASE_URL}/api/truth-report/list/?sort=${sortBy}&category=${category}`, {
                credentials: 'include'
            });

            if (res.status === 401) {
                navigate("/login?redirect=/truth-report");
                return;
            }

            const data = await res.json();
            if (data.reports) {
                setReports(data.reports);
            }
        } catch (err) {
            console.error("Failed to fetch reports:", err);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!localStorage.getItem("isLoggedIn")) {
            setNotification({ message: "Please login to report news.", type: "error" });
            setTimeout(() => navigate("/login"), 2000);
            return;
        }

        setSubmitting(true);
        

        try {
            const res = await fetch(`${API_BASE_URL}/api/truth-report/create/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
                credentials: "include"
            });

            const data = await res.json();
            if (res.ok) {
                setLastReport({
                    ...formData,
                    prediction: data.ai_result,
                    explanation_status: data.explanation_status,
                    confidence: data.confidence,
                    date: new Date().toLocaleDateString()
                });
                setShowModal(false);
                setShowSuccessModal(true);
                setFormData({ title: "", explanation: "", link: "", category: "other" });
                fetchReports();
            } else {
                console.error("Server Error Response:", data);
                setNotification({
                    message: `Submission Failed: ${data.error || "Internal Server Error"}`,
                    type: "error"
                });
            }
        } catch (err) {
            console.error("Submission error:", err);
            setNotification({
                message: "Network error. Please check your connection.",
                type: "error"
            });
        }
        setSubmitting(false);
    };

    return (
        <div className="container-custom spacing-section animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 animate-slide-up">
                <div className="max-w-2xl text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-50 border border-accent-200 mb-6 animate-scale-in">
                        <span className="w-2 h-2 rounded-full bg-accent-500"></span>
                        <span className="text-sm font-semibold text-accent-700">Community Driven</span>
                    </div>
                    <h1 className="hero-title mb-6">
                        Community <span className="text-gradient">Reports</span>
                    </h1>
                    <p className="hero-subtitle">
                        Browse news reported by the community and check preliminary authenticity scores.
                    </p>
                </div>

                <button
                    onClick={() => {
                        if (localStorage.getItem("isLoggedIn")) setShowModal(true);
                        else navigate('/login');
                    }}
                    className="btn btn-primary px-8 py-3 shadow-soft-lg btn-premium"
                >
                    <FaPlus /> Report News
                </button>
            </div>

            {/* Toolbar */}
            <div className="mb-12 flex flex-wrap items-center justify-between gap-6 bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] animate-fade-in">
                <div className="flex flex-wrap gap-4 items-center">
                    <div className="text-xs font-bold text-[#8B4513]/60 uppercase tracking-widest mr-2 flex items-center gap-2">
                        <FaFilter /> Filters:
                    </div>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="min-w-[160px] cursor-pointer bg-[#FFF8F3] border border-[#E8CFC0] text-[#6B3E2E] text-sm rounded-xl px-4 py-2.5 outline-none input-premium hover:bg-[#FFE4D6]"
                    >
                        <option value="all">All Categories</option>
                        <option value="politics">Politics</option>
                        <option value="health">Public Health</option>
                        <option value="technology">Technology</option>
                        <option value="finance">Finance</option>
                        <option value="entertainment">Media</option>
                        <option value="other">General</option>
                    </select>

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="min-w-[160px] cursor-pointer bg-[#FFF8F3] border border-[#E8CFC0] text-[#6B3E2E] text-sm rounded-xl px-4 py-2.5 outline-none input-premium hover:bg-[#FFE4D6]"
                    >
                        <option value="recent">Newest First</option>
                        <option value="popular">Most Voted</option>
                        <option value="trending">Most Flagged</option>
                    </select>
                </div>

                <div className="bg-[#FFF8F3] px-4 py-2 rounded-full border border-[#E8CFC0]">
                    <span className="text-[#6B3E2E] text-sm font-semibold">
                        {reports.length} Reports Found
                    </span>
                </div>
            </div>

            {/* Feed */}
            {loading ? (
                <div className="flex justify-center py-32">
                    <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {reports.length > 0 ? (
                        reports.map((report, i) => (
                            <div key={report.id} className="animate-fade-in" style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}>
                                <ReportCard report={report} refreshReports={fetchReports} notify={setNotification} />
                            </div>
                        ))
                    ) : (
                        <div className="empty-state bg-[#FFF3E8] rounded-2xl p-8 border-2 border-dashed border-[#E8CFC0]">
                            <div className="empty-state-icon text-[#E8CFC0]">📭</div>
                            <p className="empty-state-title text-[#6B3E2E]">No reports found</p>
                            <p className="empty-state-text text-[#8B4513]/70">Be the first to report news in this category.</p>
                        </div>
                    )}
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#2D1B14]/60 backdrop-blur-sm animate-fade-in">
                    <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-soft-xl border-none bg-[#FFF3E8] rounded-2xl">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-6 right-6 p-2 text-neutral-400 hover:text-danger hover:bg-danger/10 rounded-full transition-all"
                        >
                            <FaTimes size={20} />
                        </button>

                        <div className="p-4 md:p-8">
                            <div className="mb-8">
                                <h2 className="section-title mb-2">Submit News Report</h2>
                                <p className="text-[#475569]">Share news you suspect is fake for community verification.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#475569]">News Headline</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-[#FFF8F3] border border-[#E8CFC0] rounded-xl px-4 py-3 outline-none input-premium"
                                        placeholder="Enter the title or main claim"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-[#475569]">Category</label>
                                        <select
                                            className="w-full bg-[#FFF8F3] border border-[#E8CFC0] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#E07A3F]/20 focus:border-[#E07A3F] transition-all cursor-pointer"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            <option value="other">General</option>
                                            <option value="politics">Politics</option>
                                            <option value="health">Public Health</option>
                                            <option value="technology">Technology</option>
                                            <option value="finance">Finance</option>
                                            <option value="entertainment">Media</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-[#475569]">Source Link (Optional)</label>
                                        <input
                                            type="url"
                                            className="w-full bg-[#FFF8F3] border border-[#E8CFC0] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#E07A3F]/20 focus:border-[#E07A3F] transition-all"
                                            placeholder="https://..."
                                            value={formData.link}
                                            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-[#475569]">Why do you think this is fake?</label>
                                    <textarea
                                        required
                                        rows="4"
                                        className="w-full bg-[#FFF8F3] border border-[#E8CFC0] rounded-xl px-4 py-3 outline-none input-premium resize-none"
                                        placeholder="Provide more context or evidence..."
                                        value={formData.explanation}
                                        onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn btn-primary w-full py-3.5 text-base btn-premium"
                                >
                                    {submitting ? "Processing..." : "Submit Report"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Success Modal - "The Card Appears" */}
            {showSuccessModal && lastReport && (
                <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-[#FDF6F0] w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-[#E0C7B2] animate-scale-in">
                        <div className="bg-gradient-to-r from-[#6B3E2E] to-[#B66A3C] p-8 text-center relative">
                            <div className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer transition-colors" onClick={() => setShowSuccessModal(false)}>
                                <FaTimes />
                            </div>
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-4xl mx-auto mb-4 border border-white/30 animate-float">
                                <FaCheckCircle />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Report Submitted!</h2>
                            <p className="text-white/80 text-sm">Your report has been recorded in the community registry.</p>
                        </div>

                        <div className="p-8">
                            <div className="card-modern bg-white border-[#FFE4D6] p-6 mb-8 transform rotate-1 shadow-lg">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="badge badge-primary">{lastReport.category}</span>
                                    <span className="text-[10px] font-bold text-[#A07868] uppercase tracking-widest">{lastReport.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-[#1E1E1E] mb-3 line-clamp-2">{lastReport.title}</h3>
                                <p className="text-[#475569] text-sm italic mb-6 line-clamp-3">"{lastReport.explanation}"</p>

                                <div className="pt-4 border-t border-[#F2E6DC] flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold text-[#8B6355] tracking-tighter">System Prediction</span>
                                        <div className="flex flex-col">
                                            <span className={`text-sm font-black uppercase ${lastReport.prediction?.toLowerCase().includes('real') ? 'text-success' : 'text-danger'}`}>
                                                {lastReport.prediction}
                                            </span>
                                            {lastReport.explanation_status && (
                                                <span className={`text-[10px] font-bold ${lastReport.explanation_status === 'Correct' ? 'text-success' : 'text-danger'}`}>
                                                    Reasoning: {lastReport.explanation_status}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
                                            {localStorage.getItem("userName")?.charAt(0) || "U"}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowSuccessModal(false)}
                                className="btn btn-primary w-full py-4 text-white shadow-xl hover:shadow-2xl transition-all"
                            >
                                Continue Browsing
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Professional Notification UI (for errors/info) */}
            {notification && (
                <div className={`fixed bottom-8 right-8 z-[200] flex items-center gap-4 p-5 rounded-2xl shadow-2xl border animate-slide-up max-w-md ${notification.type === 'success'
                    ? "bg-[#FDF6F0] border-success/30 text-success"
                    : "bg-red-50 border-red-200 text-red-700"
                    }`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${notification.type === 'success' ? "bg-success/10" : "bg-red-100"
                        }`}>
                        {notification.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
                            {notification.type === 'success' ? 'Recorded' : 'Error Encountered'}
                        </h4>
                        <p className="text-neutral-600 text-sm leading-relaxed">
                            {notification.message}
                        </p>
                    </div>
                    <button
                        onClick={() => setNotification(null)}
                        className="p-2 hover:bg-neutral-200/50 rounded-full transition-colors text-neutral-400"
                    >
                        <FaTimes size={14} />
                    </button>
                </div>
            )}
        </div>
    );
}
