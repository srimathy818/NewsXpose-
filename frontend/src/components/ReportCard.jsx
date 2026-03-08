import { useState } from 'react';
import { FaThumbsUp, FaFlag, FaCheckCircle, FaComment, FaShareAlt, FaUserCheck, FaUser } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

export default function ReportCard({ report, refreshReports, notify }) {
    const [commentText, setCommentText] = useState("");
    const [showComments, setShowComments] = useState(false);
    const [loading, setLoading] = useState(false);

    // Interactions
    const handleInteraction = async (action) => {
        if (!localStorage.getItem("isLoggedIn")) {
            if (notify) notify({ message: "Please login to interact", type: "error" });
            return;
        }

        
        try {
            const res = await fetch(`${API_BASE_URL}/api/truth-report/interact/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ report_id: report.id, action }),
                credentials: "include"
            });

            if (res.ok) {
                refreshReports();
            } else {
                const data = await res.json();
                if (notify) notify({ message: data.error || "Action failed", type: "error" });
            }
        } catch (err) {
            console.error("Interaction error:", err);
            if (notify) notify({ message: "Connection error", type: "error" });
        }
    };

    // Add Comment
    const handleComment = async (e) => {
        e.preventDefault();

        if (!commentText.trim()) return;

        if (!localStorage.getItem("isLoggedIn")) {
            if (notify) notify({ message: "Please login to comment", type: "error" });
            return;
        }

        setLoading(true);
        
        try {
            const res = await fetch(`${API_BASE_URL}/api/truth-report/comment/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ report_id: report.id, text: commentText }),
                credentials: "include"
            });

            if (res.ok) {
                setCommentText(""); // Clear input
                refreshReports();   // Refresh data
                if (notify) notify({ message: "Comment added!", type: "success" });
            } else {
                if (notify) notify({ message: "Failed to post comment", type: "error" });
            }
        } catch (err) {
            console.error("Comment error:", err);
        }
        setLoading(false);
    };

    const getBadgeStyle = (badge) => {
        if (badge === "Fact Checker") return "bg-success/10 text-success border-success/20";
        if (badge === "Truth Contributor") return "bg-primary-50 text-primary-600 border-primary-100";
        return "bg-neutral-100 text-neutral-500 border-neutral-200";
    };

    const getPredictionStyle = (pred) => {
        if (!pred) return "bg-neutral-100 text-neutral-500 border-neutral-200";
        if (pred.toLowerCase().includes("real")) return "bg-success/10 text-success border-success/20";
        if (pred.toLowerCase().includes("fake")) return "bg-danger/10 text-danger border-danger/20";
        return "bg-warning/10 text-warning border-warning/20";
    };

    return (
        <div className="bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FFF8F3] flex items-center justify-center border border-[#FFE4D6]">
                        <FaUser className="text-neutral-400" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-0.5">
                            <h4 className="font-bold text-neutral-900 text-sm">{report.user}</h4>
                            {report.user_badge && (
                                <span className={`text-[10px] px-2 py-0.5 rounded-full border border-transparent font-bold flex items-center gap-1 ${getBadgeStyle(report.user_badge)}`}>
                                    {report.user_badge === "Fact Checker" && <FaCheckCircle />}
                                    {report.user_badge}
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-[#475569] font-medium">{report.date} • {report.category}</p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                    <div className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide border ${getPredictionStyle(report.ai_prediction)}`}>
                        Result: {report.ai_prediction || "Pending"}
                        {report.confidence && <span className="opacity-75 ml-1">({report.confidence})</span>}
                    </div>
                    {report.explanation_status && (
                        <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${report.explanation_status === 'Correct' ? 'bg-success/10 text-success border-success/20' : 'bg-danger/10 text-danger border-danger/20'
                            }`}>
                            Reasoning: {report.explanation_status}
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <h3 className="text-lg font-bold text-neutral-900 mb-2 leading-tight">{report.title}</h3>

            {report.link && (
                <a
                    href={report.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 text-xs hover:underline mb-3 block truncate bg-primary-50/50 px-2 py-1 rounded w-fit max-w-full"
                >
                    🔗 {report.link}
                </a>
            )}

            <p className="text-[#475569] text-sm mb-6 whitespace-pre-wrap leading-relaxed">
                {report.explanation}
            </p>

            {/* Actions Bar */}
            <div className="flex items-center gap-2 md:gap-4 border-t border-[#FFE4D6] pt-4 mt-2">
                <button
                    onClick={() => handleInteraction('upvote')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all font-bold text-xs btn-premium ${report.user_interaction === 'upvote'
                        ? "text-success bg-success/10 border border-success/20"
                        : "text-[#475569] border border-transparent hover:bg-neutral-50 hover:text-neutral-700"
                        }`}
                >
                    <FaThumbsUp />
                    <span>{report.upvotes || 0}</span>
                </button>

                <button
                    onClick={() => handleInteraction('flag')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all font-bold text-xs btn-premium ${report.user_interaction === 'flag'
                        ? "text-danger bg-danger/10 border border-danger/20"
                        : "text-[#475569] border border-transparent hover:bg-neutral-50 hover:text-neutral-700"
                        }`}
                >
                    <FaFlag />
                    <span>{report.flags || 0} Flags</span>
                </button>

                <button
                    onClick={() => setShowComments(!showComments)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all font-bold text-xs ml-auto btn-premium ${showComments
                        ? "text-primary-600 bg-primary-50 border border-primary-100"
                        : "text-[#475569] border border-transparent hover:bg-neutral-50 hover:text-neutral-700"
                        }`}
                >
                    <FaComment />
                    <span>{report.comments ? report.comments.length : 0} Comments</span>
                </button>
            </div>

            {/* Comments Section */}
            {showComments && (
                <div className="mt-4 pt-4 border-t border-[#FFE4D6] animate-fade-in">
                    <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                        {report.comments && report.comments.length > 0 ? (
                            report.comments.map((c, i) => (
                                <div key={i} className="bg-[#FFF8F3] p-3 rounded-xl text-sm border border-[#FFE4D6]">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-bold text-neutral-900 text-xs">{c.user}</span>
                                        <span className="text-neutral-400 text-[10px]">{c.date}</span>
                                    </div>
                                    <p className="text-[#475569] text-xs leading-relaxed">{c.text}</p>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-4 bg-[#FFF8F3] rounded-xl border border-dashed border-[#E8CFC0]">
                                <p className="text-[#475569] text-xs">No comments yet. Be the first to add insight!</p>
                            </div>
                        )}
                    </div>

                    {/* Add Comment */}
                    <div className="flex gap-2">
                        <input
                            type="text"
                            className="flex-1 bg-[#FFF8F3] border border-[#E8CFC0] rounded-xl px-4 py-2.5 text-xs outline-none input-premium"
                            placeholder="Add your verified insight..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleComment(e)}
                        />
                        <button
                            onClick={handleComment}
                            disabled={loading || !commentText.trim()}
                            className="btn btn-primary px-4 py-2 text-xs btn-premium"
                        >
                            Post
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
