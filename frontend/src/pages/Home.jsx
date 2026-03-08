import { useNavigate } from "react-router-dom";
import { HiOutlineLink, HiOutlinePhotograph } from "react-icons/hi";
import { FaBrain } from "react-icons/fa";

export default function Home() {
  const navigate = useNavigate();

  const handleCheckNews = (e) => {
    e.preventDefault();
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (isLoggedIn) {
      navigate("/check");
    } else {
      navigate("/login?redirect=/check");
    }
  };

  const features = [
    {
      title: "Smart Detection",
      description: "Instantly analyze news articles using advanced algorithms to determine credibility with high accuracy.",
      icon: <FaBrain className="w-8 h-8 text-primary-600" />,
      gradient: "from-primary-100 to-primary-50"
    },
    {
      title: "URL Analysis",
      description: "Verify the authenticity of any web link or news source in seconds before you share.",
      icon: <HiOutlineLink className="w-8 h-8 text-accent-500" />,
      gradient: "from-accent-100 to-accent-50"
    },
    {
      title: "Image Forensics",
      description: "Detect manipulated images and deepfakes by scanning visual content for digital alterations.",
      icon: <HiOutlinePhotograph className="w-8 h-8 text-primary-700" />,
      gradient: "from-primary-200 to-primary-100"
    }
  ];

  return (
    <div className="min-h-screen w-full flex flex-col pt-32 pb-32 px-6">
      {/* Hero Section */}
      <div className="relative max-w-5xl mx-auto text-center mb-24 z-0 animate-slide-up">


        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-50 border border-accent-200 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
          <span className="text-sm font-semibold text-accent-700">Advanced News Verification</span>
        </div>

        <h1 className="hero-title mb-6">
          Expose the Truth with{" "}
          <span className="text-gradient">NewsXpose</span>
        </h1>

        <p className="hero-subtitle max-w-2xl mx-auto mb-10">
          Instantly verify articles, posters, and web links. Our advanced
          verification engine keeps your feed authentic and trustworthy.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleCheckNews}
            className="btn btn-primary px-8 py-4 text-base btn-premium"
          >
            Check News Now
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Core Verification Engines</h2>
          <p className="section-subtitle">Advanced tools to detect misinformation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center bg-[#FFF3E8] rounded-2xl p-6 border border-[#FFE4D6] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover animate-fade-in"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
            >
              <div className={`w-16 h-16 mx-auto mb-5 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">{feature.title}</h3>
              <p className="text-[#475569] leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
