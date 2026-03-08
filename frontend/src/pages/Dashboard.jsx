import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaChartBar, FaCheckCircle, FaExclamationTriangle, FaHistory } from 'react-icons/fa';
import { API_BASE_URL } from '../config/api';

const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      const easing = (x) => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);

      setCount(Math.floor(easing(percentage) * end));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <>{count}</>;
};

export default function Dashboard() {
  const [stats, setStats] = useState({
    user: { name: '', email: '' },
    total_checks: 0,
    real_news: 0,
    fake_news: 0,
    recent_activity: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login?redirect=/dashboard");
      return;
    }

    
    fetch(`${API_BASE_URL}/api/dashboard-stats/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token")}`,
      },
      credentials: 'include'
    })
      .then(async res => {
        if (res.status === 401) {
          throw new Error("Please log in to view your dashboard.");
        }
        const responseText = await res.text();
        if (!res.ok) {
          const data = responseText ? JSON.parse(responseText) : {};
          throw new Error(data.error || "Failed to fetch stats");
        }
        return responseText ? JSON.parse(responseText) : {};
      })
      .then(data => {
        setStats({
          user: data.user || { name: 'User', email: 'user@example.com' },
          total_checks: data.total_checks || 0,
          real_news: data.real_news || 0,
          fake_news: data.fake_news || 0,
          recent_activity: data.recent_activity || []
        });
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] animate-fade-in">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom spacing-section text-center animate-fade-in">
        <div className="max-w-md mx-auto bg-[#FFF3E8] rounded-2xl p-6 border border-[#FFE4D6] shadow-[0_4px_20px_rgba(255,140,66,0.08)]">
          <div className="text-5xl mb-6">⚠️</div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">Dashboard Access Error</h2>
          <p className="text-[#475569] mb-8">{error}</p>
          <Link to="/login" className="btn btn-primary w-full">Back to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom spacing-section animate-fade-in">
      {/* Header */}
      <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6 border-b border-primary-100 pb-8 animate-slide-up">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-4 animate-scale-in">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-primary-700">Live Workspace</span>
          </div>
          <h1 className="hero-title mb-1">
            Welcome,
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-2 break-words">
            <span className="text-gradient hover:text-gradient-accent transition-all duration-300">{stats.user.name}</span>
          </h2>
          <p className="text-[#475569] text-sm font-medium">{stats.user.email}</p>
        </div>
        <Link to="/check" className="btn btn-primary px-8 py-3 text-base shadow-soft-lg btn-premium">
          Start New Analysis
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          {
            label: "Total Analysis",
            value: stats.total_checks,
            desc: "Articles verified",
            icon: <FaChartBar />,
            bg: "bg-primary-50",
            text: "text-primary-700"
          },
          {
            label: "Verified Authentic",
            value: stats.real_news,
            desc: "Confirmed real sources",
            icon: <FaCheckCircle />,
            bg: "bg-success/10",
            text: "text-success"
          },
          {
            label: "Misinformation",
            value: stats.fake_news,
            desc: "Flagged as fake",
            icon: <FaExclamationTriangle />,
            bg: "bg-danger/10",
            text: "text-danger"
          },
        ].map((stat, i) => (
          <div
            key={i}
            className="group bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover animate-fade-in"
            style={{ animationDelay: `${i * 150}ms`, animationFillMode: 'both' }}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.text} text-xl transform group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              {i === 0 && <span className="badge badge-accent animate-pulse">All Time</span>}
            </div>
            <p className="text-4xl font-bold text-neutral-900 mb-2 tracking-tight group-hover:text-primary-600 transition-colors">
              <CountUp end={stat.value} />
            </p>
            <p className="text-sm font-semibold text-[#475569] uppercase tracking-wide mb-1">{stat.label}</p>
            <p className="text-xs text-[#475569]">{stat.desc}</p>
          </div>
        ))}
      </div>

      {/* History */}
      <div className="animate-slide-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title mb-0 flex items-center gap-3">
            <FaHistory className="text-primary-600 text-xl" />
            Recent Activity
          </h2>
          <Link to="/history" className="text-sm font-bold text-accent-500 hover:text-accent-600 flex items-center gap-2 transition-colors hover:translate-x-1">
            View Full History →
          </Link>
        </div>

        <div className="overflow-hidden p-0 border border-[#FFE4D6] bg-[#FFF3E8] rounded-2xl shadow-[0_4px_20px_rgba(255,140,66,0.08)] transition-all duration-300 hover:shadow-soft-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFE4D6]/50 border-b border-[#FFE4D6]">
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-[#475569]">Content Snippet</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-[#475569] text-center">Verdict</th>
                  <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-[#475569] text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FFE4D6]">
                {stats.recent_activity.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-8 py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-4xl">📝</span>
                        <p className="text-[#475569] font-medium">No activity recorded yet.</p>
                        <Link to="/check" className="text-accent-500 text-sm font-bold hover:underline">Verify your first article now</Link>
                      </div>
                    </td>
                  </tr>
                ) : (
                  stats.recent_activity.map((item, i) => (
                    <tr key={i} className="row-hover transition-colors duration-200 group animate-fade-in" style={{ animationDelay: `${500 + (i * 100)}ms`, animationFillMode: 'both' }}>
                      <td className="px-8 py-6">
                        <div className="text-neutral-700 font-medium text-sm line-clamp-1 max-w-xl group-hover:text-primary-700 transition-colors">
                          {item.text}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-center">
                          <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border transform group-hover:scale-105 transition-transform duration-300 ${item.result.toLowerCase().includes("fake")
                            ? "bg-danger/10 text-danger border-danger/20"
                            : item.result.toLowerCase().includes("real")
                              ? "bg-success/10 text-success border-success/20"
                              : "bg-[#FFE4D6] text-primary-700 border-[#FFD0B0]"
                            }`}>
                            {item.result}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <span className="text-xs font-semibold text-[#475569]">{item.created_at}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
