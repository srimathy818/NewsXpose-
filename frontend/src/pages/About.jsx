import { FaLinkedinIn, FaGithub } from "react-icons/fa";

export default function About() {
  return (
    <div className="container-custom spacing-section animate-fade-in">
      {/* Editorial Header */}
      <div className="mb-24 text-center border-b border-neutral-200 pb-16 animate-slide-up">
        <h1 className="hero-title mb-8 max-w-4xl mx-auto">
          Truth in the <span className="text-gradient">Noise.</span>
        </h1>
        <p className="hero-subtitle max-w-2xl mx-auto font-serif italic text-[#475569]">
          "Neutralizing digital misinformation through algorithmic transparency and operative awareness."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mb-32">
        {/* Left Aspect: Project Context */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-6">
            <h2 className="section-title flex items-center gap-3 text-slate-900">
              <span className="w-1.5 h-8 bg-primary-600 rounded-full"></span>
              Project Overview
            </h2>
            <div className="space-y-6 text-[#475569] text-lg leading-relaxed text-justify">
              <p>
                <strong>NewsXpose</strong> is a comprehensive website developed as a final year academic project. It addresses the critical modern challenge of digital misinformation by leveraging advanced verification algorithms.
              </p>
              <p>
                This platform represents the culmination of extensive research into media literacy and automated fact-checking. Designed and deployed by <strong>S. Srimathy</strong> of <strong>APC Mahalakshmi College for Women</strong>, the project aims to provide users with accessible tools to discern truth from fabrication in an era of information overload.
              </p>
              <blockquote className="border-l-4 border-accent-300 pl-6 py-2 italic text-slate-800 bg-accent-50/30 rounded-r-xl">
                "Our mission is to empower individuals with the technological means to independently verify information, fostering a more informed and resilient digital society."
              </blockquote>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="card-modern hover:border-accent-400 card-premium-hover animate-fade-in" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
              <div className="text-xs font-bold text-accent-600 uppercase tracking-widest mb-4">Vector 01</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Detection</h3>
              <p className="text-[#475569] text-sm leading-relaxed">Utilizing multi-modal neural networks to identify patterns of structural manipulation in archival and live data.</p>
            </div>
            <div className="card-modern hover:border-accent-400 card-premium-hover animate-fade-in" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
              <div className="text-xs font-bold text-accent-600 uppercase tracking-widest mb-4">Vector 02</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Neutralization</h3>
              <p className="text-[#475569] text-sm leading-relaxed">Slow down the viral spread of non-factual content by introducing verification friction in the sharing cycle.</p>
            </div>
          </div>

          {/* New Expanded Project Information */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '500ms', animationFillMode: 'both' }}>
            <h2 className="section-title flex items-center gap-3 text-slate-900">
              <span className="w-1.5 h-8 bg-accent-500 rounded-full"></span>
              Platform Features
            </h2>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <p className="text-[#475569] text-base leading-relaxed">
                NewsXpose offers a multi-layered approach to combating fake news. By combining advanced AI analysis with community-driven insights, it creates a robust ecosystem for truth verification.
              </p>
              <ul className="space-y-3 text-[#475569] text-sm">
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">✦</span>
                  <span><strong>AI-Powered Analysis:</strong> Instant assessment of news authenticity using NLP models to detect bias, clickbait, and fabricated claims.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">✦</span>
                  <span><strong>Community Reports:</strong> A crowdsourced verification system allowing users to flag suspicious content and provide valuable context.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">✦</span>
                  <span><strong>InfoShield:</strong> Interactive educational modules designed to boost media literacy and train users on how to spot digital manipulation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary-600 mt-1">✦</span>
                  <span><strong>Voice Accessibility:</strong> Audio summaries and accessible interfaces ensuring critical information reaches all demographics regardless of reading ability.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Aspect: The Source */}
        <div className="lg:col-span-5 relative animate-fade-in" style={{ animationDelay: '600ms', animationFillMode: 'both' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-accent-100 rounded-[40px] transform rotate-3 scale-105 opacity-50 blur-xl animate-pulse"></div>

          <div className="card-modern relative bg-[#FFF9F5] overflow-hidden p-0 border border-slate-200 shadow-soft-xl card-premium-hover">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-50 rounded-full blur-[80px] -mr-16 -mt-16"></div>

            <div className="p-10 relative z-10">
              <div className="mb-10">
                <div className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-3">Student</div>
                <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-6">S. Srimathy</h2>
                <div className="h-1 w-12 bg-accent-500 rounded-full"></div>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-xs font-bold text-[#475569] uppercase tracking-widest mb-2">Affiliation</h4>
                  <p className="text-slate-900 font-bold uppercase tracking-widest text-sm">APC Mahalaxmi College for Women</p>
                </div>

                <p className="text-[#475569] text-sm leading-relaxed italic border-l-4 border-primary-200 pl-6">
                  "This platform is more than a technical implementation; it is a civic contribution to the restoration of truth. We must navigate the digital landscape with rigorous skepticism and ethical tools."
                </p>

                <div className="pt-6 flex gap-4">
                  <a href="https://www.linkedin.com/in/srimathy-s-460489292?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600 hover:bg-primary-600 hover:text-white transition-all duration-300 animate-scale-in">
                    <FaLinkedinIn />
                  </a>
                  <div className="flex flex-col justify-center">
                    <p className="text-[10px] font-bold text-[#475569] uppercase tracking-wider">Contact for Queries</p>
                    <a href="mailto:srimathyshanmugavel3@gmail.com" className="text-sm font-bold text-accent-600 hover:underline">
                      srimathyshanmugavel3@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Footnote */}
      {/* Philosophy Footnote */}
      <div className="text-center max-w-2xl mx-auto py-16 border-t border-neutral-200">
      </div>
    </div>
  );
}
