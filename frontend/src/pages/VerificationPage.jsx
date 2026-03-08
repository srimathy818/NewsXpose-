
import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import QRCode from "react-qr-code";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import { API_BASE_URL } from "../config/api";

export default function VerificationPage() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [notification, setNotification] = useState(null);
    const certificateRef = useRef(null);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                
                const res = await fetch(`${API_BASE_URL}/api/verify/${id}/`);

                if (!res.ok) {
                    throw new Error("Verification record not found");
                }

                const json = await res.json();
                setData(json);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    const downloadPDF = async () => {
        if (!certificateRef.current) return;

        try {
            const canvas = await html2canvas(certificateRef.current, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff"
            });

            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "mm", "a4");
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
            pdf.save(`NewsXpose-Verification-${id}.pdf`);
            setNotification({ message: "Certificate downloaded successfully!", type: "success" });
            setTimeout(() => setNotification(null), 3000);
        } catch (err) {
            setNotification({ message: "Failed to generate PDF. Please try again.", type: "error" });
            console.error(err);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
                <div className="text-red-500 text-6xl mb-4">⚠️</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Verification Failed</h1>
                <p className="text-gray-600">{error}</p>
                <p className="text-gray-500 text-sm mt-4">ID: {id}</p>
            </div>
        );
    }

    const isReal = data.result.toLowerCase().includes("real");
    const resultColor = isReal ? "text-green-600" : "text-red-600";
    const bgBadge = isReal ? "bg-green-100" : "bg-red-100";
    const borderColor = isReal ? "border-green-500" : "border-red-500";

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 flex flex-col items-center">

            {/* Certificate Container */}
            <div
                ref={certificateRef}
                className="bg-white max-w-2xl w-full shadow-2xl rounded-xl overflow-hidden border-8 border-double border-gray-200 p-8 md:p-12 relative"
            >
                {/* Header */}
                <div className="text-center mb-8 pb-6 border-b-2 border-gray-100">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-3xl">🛡️</span>
                        <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-wide">
                            OFFICIAL VERIFICATION
                        </h1>
                    </div>
                    <p className="text-gray-500 uppercase tracking-widest text-xs font-semibold">
                        NewsXpose Integrity System
                    </p>
                </div>

                {/* Content */}
                <div className="space-y-6">

                    {/* Status Badge */}
                    <div className={`text-center py-4 rounded-lg border-2 ${borderColor} ${bgBadge} mb-8`}>
                        <span className="block text-sm uppercase font-bold text-gray-500 mb-1">Verdict</span>
                        <span className={`text-4xl font-black uppercase tracking-wider ${resultColor}`}>
                            {data.result}
                        </span>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                        <div>
                            <p className="text-gray-500 font-semibold uppercase text-xs mb-1">Verification ID</p>
                            <p className="font-mono text-lg bg-gray-100 p-2 rounded border border-gray-200 select-all">
                                {data.id}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-500 font-semibold uppercase text-xs mb-1">Verified On</p>
                            <p className="text-lg text-gray-800">{data.date}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 font-semibold uppercase text-xs mb-1">Type</p>
                            <p className="text-lg capitalize text-gray-800">{data.type}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 font-semibold uppercase text-xs mb-1">Verified By</p>
                            <p className="text-lg text-gray-800">{data.verified_by}</p>
                        </div>
                    </div>

                    {/* Analysis / Text Snippet */}
                    <div className="mt-8">
                        <p className="text-gray-500 font-semibold uppercase text-xs mb-2">Content Checked</p>
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 italic text-gray-700 leading-relaxed text-sm max-h-32 overflow-y-auto">
                            "{data.text.length > 300 ? data.text.substring(0, 300) + "..." : data.text}"
                        </div>
                    </div>

                    {/* QR Code Section */}
                    <div className="flex flex-col items-center justify-center mt-12 pt-8 border-t-2 border-gray-100">
                        <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-200">
                            <QRCode
                                value={window.location.href}
                                size={120}
                                level="H"
                                fgColor="#1a1a1a"
                            />
                        </div>
                        <p className="mt-4 text-xs text-gray-400 uppercase tracking-widest">
                            Scan to authenticate this record
                        </p>
                    </div>

                </div>

                {/* Watermark */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
                    <svg width="400" height="400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2zm0-6h2v4h-2z" />
                    </svg>
                </div>
            </div>

            {/* Action Buttons (Don't print this) */}
            <div className="mt-8 flex gap-4 print:hidden">
                <button
                    onClick={downloadPDF}
                    className="bg-gray-900 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-gray-700 transition-transform active:scale-95 flex items-center gap-2"
                >
                    <span>📄</span> Download Certificate
                </button>
                <button
                    onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        setNotification({ message: "Verification link copied to clipboard!", type: "success" });
                        setTimeout(() => setNotification(null), 3000);
                    }}
                    className="bg-white text-gray-800 px-6 py-3 rounded-full font-bold shadow-lg border border-gray-200 hover:bg-gray-50 transition-transform active:scale-95 flex items-center gap-2"
                >
                    <span>🔗</span> Copy Link
                </button>
            </div>

            {/* Professional Notification */}
            {notification && (
                <div className={`fixed bottom-8 right-8 z-[200] flex items-center gap-4 p-5 rounded-2xl shadow-2xl border animate-slide-up max-w-md ${notification.type === 'success' ? "bg-[#FDF6F0] border-success/30 text-success" : "bg-red-50 border-red-200 text-red-700"
                    }`}>
                    <div className="flex-1 text-sm font-medium">{notification.message}</div>
                </div>
            )}
        </div>
    );
}
