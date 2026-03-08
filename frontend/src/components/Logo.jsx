export default function Logo({ size = "w-10 h-10", iconOnly = false, textClass = "text-2xl" }) {
    return (
        <div className="relative flex items-center gap-3 w-fit">
            <div className={`relative group ${size} flex-shrink-0`}>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-accent-400/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* SVG Icon */}
                <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full relative z-10 filter drop-shadow-lg"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#4A2C20" />
                            <stop offset="50%" stopColor="#C65A1E" />
                            <stop offset="100%" stopColor="#A0400B" />
                        </linearGradient>
                    </defs>

                    {/* Hexagonal Outer Frame */}
                    <path
                        d="M50 5 L89 27.5 L89 72.5 L50 95 L11 72.5 L11 27.5 Z"
                        fill="none"
                        stroke="url(#logoGradient)"
                        strokeWidth="4"
                    />

                    {/* Stylized 'X' and Lens */}
                    <circle cx="50" cy="50" r="30" fill="white" fillOpacity="0.05" />
                    <path
                        d="M35 35 L65 65 M65 35 L35 65"
                        stroke="#C65A1E"
                        strokeWidth="8"
                        strokeLinecap="round"
                    />
                    <circle cx="50" cy="50" r="8" fill="url(#logoGradient)" />
                </svg>
            </div>

            {!iconOnly && (
                <span className={`font-display font-bold tracking-tight text-[#2B1B14] whitespace-nowrap ${textClass}`}>
                    NewsXpose
                </span>
            )}
        </div>
    );
}
