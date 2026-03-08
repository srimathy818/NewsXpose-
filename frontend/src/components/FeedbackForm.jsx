import React, { useState } from 'react';
import { FaStar, FaTimes, FaPaperPlane } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

export default function FeedbackForm({ newsId, onClose }) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [comment, setComment] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) return;

        setSubmitting(true);
        try {
            
            const response = await fetch(`${API_BASE_URL}/api/feedback/submit/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    news_id: newsId,
                    rating: rating,
                    comment: comment
                }),
                credentials: 'include'
            });

            if (response.ok) {
                setSubmitted(true);
                setTimeout(() => onClose(), 2000);
            }
        } catch (err) {
            console.error("Feedback error:", err);
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="text-center py-8 animate-fade-in">
                <div className="w-16 h-16 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                    ✓
                </div>
                <h4 className="text-lg font-bold text-neutral-900 mb-2">Thank You!</h4>
                <p className="text-neutral-500 text-sm">Your feedback helps us improve our verification engine.</p>
            </div>
        );
    }

    return (
        <div className="animate-scale-in">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-1">How was the analysis?</h3>
                    <p className="text-neutral-500 text-sm">Help us refine our verification transparency and accuracy.</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-neutral-200 rounded-full transition-colors"
                >
                    <FaTimes className="text-neutral-400" />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col items-center gap-3">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Rate the Result</p>
                    <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className="text-3xl transition-all duration-200 hover:scale-125 focus:outline-none"
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHover(star)}
                                onMouseLeave={() => setHover(0)}
                            >
                                <FaStar
                                    className={`${(hover || rating) >= star
                                        ? 'text-accent-500 drop-shadow-sm'
                                        : 'text-neutral-200'
                                        }`}
                                />
                            </button>
                        ))}
                    </div>
                    <span className="text-sm font-semibold text-accent-700 h-5">
                        {rating === 1 && "Very Poor"}
                        {rating === 2 && "Incorrect"}
                        {rating === 3 && "Neutral / Okay"}
                        {rating === 4 && "Accurate"}
                        {rating === 5 && "Excellent Analysis!"}
                    </span>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">
                        Additional Comments (Optional)
                    </label>
                    <textarea
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white focus:border-accent-400 focus:ring-2 focus:ring-accent-400/20 outline-none transition-all resize-none min-h-[100px] text-sm"
                        placeholder="Tell us what we could improve..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-6 py-3 rounded-full text-sm font-bold text-neutral-500 hover:bg-neutral-100 transition-colors"
                    >
                        Skip
                    </button>
                    <button
                        type="submit"
                        disabled={submitting || rating === 0}
                        className="flex-[2] btn btn-primary py-3 text-sm disabled:opacity-50"
                    >
                        {submitting ? (
                            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                        ) : (
                            <>
                                <FaPaperPlane className="text-xs" />
                                Submit Feedback
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
