import React from 'react';
import QRCode from 'react-qr-code';
import Logo from './Logo';
import { getBaseUrl } from '../utils/getBaseUrl';

export default function TruthCard({ result, text, verificationId, cardRef }) {
    if (!result) return null;

    const isReal = result.toLowerCase().includes("real");
    const timestamp = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Clean text for display - remove too much whitespace or markdown
    const cleanText = text ? (text.length > 250 ? text.substring(0, 250) + "..." : text) : "Media Content Analysis";

    return (
        <div
            ref={cardRef}
            className="w-[800px] h-[800px] bg-[#FDF6F0] p-16 flex flex-col justify-between border-[16px] border-[#E0C7B2] relative overflow-hidden"
            style={{
                fontFamily: "'Outfit', 'Inter', sans-serif",
                boxSizing: 'border-box'
            }}
        >
            {/* Background Texture/Accent */}
            <div className={`absolute top-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 ${isReal ? 'bg-green-500' : 'bg-red-600'}`} />
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#5B3A2A 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

            <div className="z-10">
                <div className="flex justify-between items-start mb-12">
                    <Logo size="w-24 h-24" textClass="text-4xl" />
                    <div className="text-right">
                        <p className="text-[12px] font-bold text-[#8B6355] uppercase tracking-[0.3em] mb-1">Verification Date</p>
                        <p className="text-lg font-bold text-[#5B3A2A]">{timestamp}</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="h-[2px] w-12 bg-[#B66A3C]" />
                        <p className="text-[12px] font-bold text-[#B66A3C] uppercase tracking-[0.3em]">Analyzed Content</p>
                    </div>
                    <h2 className="text-3xl font-extrabold text-[#2B1B14] leading-[1.3] italic">
                        "{cleanText}"
                    </h2>
                </div>
            </div>

            <div className="z-10 flex items-end justify-between">
                <div className="flex-1 pr-8">
                    <div className={`inline-flex flex-col items-start gap-1 p-6 rounded-2xl border-4 mb-6 shadow-xl transform rotate-[-2deg] ${isReal
                            ? 'border-green-600 bg-white text-green-700'
                            : 'border-red-600 bg-white text-red-700'
                        }`}>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Official Verdict</p>
                        <span className="text-5xl font-black uppercase tracking-tighter leading-none">
                            {isReal ? "Verified Real" : "Fake News"}
                        </span>
                    </div>
                    <p className="text-sm text-[#8B6355] font-semibold tracking-tight leading-relaxed max-w-[420px]">
                        This content has been cross-referenced using NewsXpose's multi-layered verification engine. Scan the QR code for a comprehensive breakdown and proof of authenticity.
                    </p>
                </div>

                {verificationId && (
                    <div className="flex flex-col items-center gap-3">
                        <div className="bg-white p-4 rounded-2xl shadow-2xl border-2 border-[#E0C7B2] transform rotate-[1deg]">
                            <QRCode
                                size={140}
                                value={`${getBaseUrl()}/verify/${verificationId}`}
                                viewBox={`0 0 140 140`}
                                level="H"
                            />
                        </div>
                        <p className="text-[10px] font-bold text-[#8B6355] uppercase tracking-widest">Scan to Verify</p>
                    </div>
                )}
            </div>

            {/* Bottom Branding */}
            <div className="z-10 border-t border-[#E0C7B2] pt-6 flex justify-between items-center">
                <p className="text-[10px] font-bold text-[#A07868] uppercase tracking-[0.2em]">© 2026 NEWSXPOSE DIGITAL DEFENSE</p>
                <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#B66A3C]" />
                    <div className="w-2 h-2 rounded-full bg-[#E0C7B2]" />
                    <div className="w-2 h-2 rounded-full bg-[#5B3A2A]" />
                </div>
            </div>

            {/* Corner Decorative Elements */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#B66A3C]/10 rounded-tl-full" />
            <div className="absolute top-0 left-0 w-full h-4 bg-[#B66A3C]" />
        </div>
    );
}
