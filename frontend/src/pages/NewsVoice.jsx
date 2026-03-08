import { useState, useRef } from "react";
import { FaMicrophone, FaVolumeUp, FaFileUpload, FaPlay, FaPause, FaNewspaper } from "react-icons/fa";
import { API_BASE_URL } from "../config/api";

export default function NewsVoice() {
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [summary, setSummary] = useState("");
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [notification, setNotification] = useState(null);

    const speechRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
            setSummary("");
            stopAudio();
        }
    };

    const handleUpload = async () => {
        if (!image) return;

        setLoading(true);
        setSummary("");
        stopAudio();

        
        const formData = new FormData();
        formData.append("image", image);

        try {
            const res = await fetch(`${API_BASE_URL}/api/newspaper-summarize/`, {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            if (res.ok) {
                setSummary(data.summary);
            } else {
                setNotification({ message: data.error || "Summarization failed", type: "error" });
            }
        } catch (err) {
            console.error("Upload error:", err);
            setNotification({ message: "Network error. Please try again.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    const playAudio = () => {
        if (!summary) return;

        window.speechSynthesis.cancel();

        // Split text into sentences or manageable chunks for robust playback
        // Most browsers (Chrome) stop speaking after ~20 seconds if given one long string
        const sentences = summary.match(/[^.!?]+[.!?]+/g) || [summary];
        let currentSentence = 0;

        const speakNext = () => {
            if (currentSentence >= sentences.length) {
                setIsSpeaking(false);
                return;
            }

            const utterance = new SpeechSynthesisUtterance(sentences[currentSentence].trim());

            // Get available voices and pick a professional one
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) ||
                voices.find(v => v.lang.startsWith('en')) ||
                voices[0];

            if (preferredVoice) utterance.voice = preferredVoice;
            utterance.rate = 0.95; // Natural pace
            utterance.pitch = 1.0;

            utterance.onstart = () => setIsSpeaking(true);
            utterance.onend = () => {
                currentSentence++;
                speakNext();
            };
            utterance.onerror = () => {
                console.error("TTS Error in sentence:", currentSentence);
                setIsSpeaking(false);
            };

            speechRef.current = utterance;
            window.speechSynthesis.speak(utterance);
        };

        speakNext();
    };

    const stopAudio = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    return (
        <div className="container-custom spacing-section animate-fade-in">
            <div className="max-w-4xl mx-auto text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 border border-primary-200 mb-4 animate-float">
                    <FaMicrophone className="text-primary-700" />
                    <span className="text-sm font-bold text-primary-700">Audio News Assistant</span>
                </div>
                <h1 className="hero-title mb-4">Newspaper <span className="text-gradient">Voice AI</span></h1>
                <p className="text-[#475569] font-medium text-lg">Upload an article to get an AI summary read aloud to you.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                {/* Upload Section */}
                <div className="card-modern p-10 bg-white/80 backdrop-blur-md border-[#E8CFC0] flex flex-col">
                    <h3 className="text-xl font-bold text-[#6B3E2E] mb-6 flex items-center gap-2">
                        <FaFileUpload className="text-primary-600" />
                        Article Upload
                    </h3>

                    <div
                        className="w-full h-80 border-4 border-dashed border-[#E8CFC0] rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-all relative overflow-hidden group mb-8 flex-1"
                        onClick={() => document.getElementById('news-upload').click()}
                    >
                        {imagePreview ? (
                            <img src={imagePreview} alt="News Preview" className="w-full h-full object-cover rounded-xl" />
                        ) : (
                            <div className="text-center group-hover:scale-110 transition-transform">
                                <FaNewspaper className="text-6xl text-[#E8CFC0] mb-4 mx-auto" />
                                <p className="text-[#6B3E2E] font-bold">Upload Newspaper Image</p>
                                <p className="text-neutral-400 text-xs mt-1">Tap to select or drag and drop</p>
                            </div>
                        )}
                        <input
                            id="news-upload"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </div>

                    <button
                        onClick={handleUpload}
                        disabled={loading || !image}
                        className="btn btn-primary w-full py-4 text-base font-bold shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : <FaMicrophone />}
                        {loading ? "AI is reading..." : "Summarize & Generate Voice"}
                    </button>
                </div>

                {/* Result Section */}
                <div className="card-modern p-10 bg-[#FFFBF7] border-[#FFE4D6] flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-[#6B3E2E] flex items-center gap-2">
                            <FaVolumeUp className="text-accent-600" />
                            AI Summary
                        </h3>
                        {summary && (
                            <div className="badge badge-success animate-pulse">Ready to Speak</div>
                        )}
                    </div>

                    <div className="flex-1 bg-[#FDF6F0] rounded-2xl p-8 border border-[#E8CFC0] relative flex items-center justify-center">
                        {summary ? (
                            <p className="text-[#475569] leading-relaxed text-lg font-medium whitespace-pre-wrap animate-fade-in italic">
                                "{summary}"
                            </p>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center text-neutral-400 opacity-60">
                                <FaVolumeUp className="text-5xl mb-4" />
                                <p>Waiting for an article...</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 flex gap-4">
                        <button
                            onClick={playAudio}
                            disabled={!summary || isSpeaking}
                            className={`flex-1 btn py-4 text-white font-bold flex items-center justify-center gap-3 transition-all ${!summary ? 'bg-neutral-300' : 'bg-success hover:bg-success-dark shadow-lg hover:shadow-success/20'
                                }`}
                        >
                            <FaPlay /> Play Summary
                        </button>
                        <button
                            onClick={stopAudio}
                            disabled={!isSpeaking}
                            className={`flex-1 btn py-4 font-bold flex items-center justify-center gap-3 transition-all ${!isSpeaking ? 'bg-neutral-200 text-neutral-400' : 'bg-danger text-white hover:bg-danger-dark shadow-lg'
                                }`}
                        >
                            <FaPause /> Stop
                        </button>
                    </div>
                </div>
            </div>

            {/* Notification */}
            {notification && (
                <div className={`fixed bottom-8 right-8 z-50 flex items-center gap-4 p-5 rounded-2xl shadow-2xl border animate-slide-up ${notification.type === 'success' ? "bg-success/10 border-success/30 text-success" : "bg-red-50 border-red-200 text-red-700"
                    }`}>
                    <div className="flex-1 text-sm font-bold">{notification.message}</div>
                    <button onClick={() => setNotification(null)} className="text-neutral-400">×</button>
                </div>
            )}
        </div>
    );
}
