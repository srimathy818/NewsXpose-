import React, { useState, useRef } from 'react';
import { FaCopy, FaShareAlt, FaCheck, FaImage, FaDownload } from 'react-icons/fa';
import html2canvas from 'html2canvas';
import TruthCard from './TruthCard';

export default function ShareResult({ result, text, verificationId, notify }) {
    const [copied, setCopied] = useState(false);
    const [downloading, setDownloading] = useState(false);
    const cardRef = useRef(null);

    // Helper to generate shareable text for clipboard/native share
    const generateShareText = () => {
        const timestamp = new Date().toLocaleString();
        const headline = text
            ? (text.length > 100 ? text.substring(0, 100) + '...' : text)
            : 'Image Content Analysis';

        return `🔍 NewsXpose Verification\n\n📌 Content: ${headline}\n📊 Verdict: ${result}\n📅 ${timestamp}\n\nCheck authenticity here: ${window.location.href}`;
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(generateShareText());
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    const handleDownloadCard = async () => {
        if (!cardRef.current) return;
        setDownloading(true);
        try {
            // Wait a tiny bit for any layout/ref to be ready
            await new Promise(r => setTimeout(r, 100));

            const canvas = await html2canvas(cardRef.current, {
                scale: 2, // High resolution
                backgroundColor: "#FDF6F0",
                useCORS: true,
                logging: false,
            });

            const image = canvas.toDataURL("image/jpeg", 0.9);
            const link = document.createElement("a");
            link.href = image;
            link.download = `NewsXpose_Verification_${new Date().getTime()}.jpg`;
            link.click();
        } catch (err) {
            console.error("Failed to generate image:", err);
            if (notify) notify({ message: "Could not generate the image card. Please try again.", type: "error" });
        } finally {
            setDownloading(false);
        }
    };

    const handleNativeShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'NewsXpose Verification Result',
                    text: generateShareText(),
                    url: window.location.href,
                });
            } catch (err) {
                console.error('Error sharing:', err);
            }
        } else {
            handleCopy();
            if (notify) notify({ message: "Sharing not supported. Result copied to clipboard!", type: "success" });
        }
    };

    return (
        <>
            {/* Hidden Card Template for Export */}
            <div className="fixed -top-[2000px] -left-[2000px] z-[-50] pointer-events-none opacity-0">
                <TruthCard
                    result={result}
                    text={text}
                    verificationId={verificationId}
                    cardRef={cardRef}
                />
            </div>

            <div className="card-modern bg-neutral-100/40 border-neutral-200/60 p-5">
                <h3 className="text-base font-bold text-neutral-900 mb-2 flex items-center gap-2">
                    <FaShareAlt className="scale-90 text-[#6B3E2E]" />
                    Share Results
                </h3>
                <p className="text-neutral-500 text-[10px] mb-4 leading-relaxed font-medium">
                    Help stop the spread of misinformation by sharing this verified result with your community.
                </p>

                <div className="flex flex-col gap-2.5">
                    <button
                        onClick={handleDownloadCard}
                        disabled={downloading}
                        className={`btn w-full justify-center gap-2 text-[13px] py-2.5 transition-all duration-300 border-none bg-gradient-to-r from-[#E07A3F] to-[#B66A3C] text-white hover:shadow-lg hover:brightness-110 active:scale-95 ${downloading ? "opacity-70 cursor-wait" : ""}`}
                    >
                        {downloading ? (
                            <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                        ) : (
                            <FaDownload className="text-xs" />
                        )}
                        <span className="font-bold">{downloading ? "Processing..." : "Download Share Card"}</span>
                    </button>

                    <button
                        onClick={handleCopy}
                        className={`btn w-full justify-center gap-2 text-[13px] py-2.5 transition-all duration-300 font-bold ${copied
                            ? "bg-success text-white border-none shadow-md"
                            : "bg-white text-neutral-700 border border-neutral-300/60 hover:bg-neutral-50 hover:border-neutral-400"
                            }`}
                    >
                        {copied ? <FaCheck className="text-xs" /> : <FaCopy className="text-xs opacity-70" />}
                        <span>{copied ? "Copied!" : "Copy URL & Report"}</span>
                    </button>

                    <button
                        onClick={handleNativeShare}
                        className="btn bg-neutral-200/80 hover:bg-neutral-300 font-bold text-neutral-700 border-none w-full justify-center gap-2 text-[13px] py-2.5 transition-all"
                    >
                        <FaShareAlt className="text-xs opacity-70" />
                        <span>Native Share</span>
                    </button>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-200/50 text-center">
                    <p className="text-[8px] text-neutral-400 font-black uppercase tracking-widest">
                        NEWSXPOSE VERIFICATION SYSTEM
                    </p>
                </div>
            </div>
        </>
    );
}
