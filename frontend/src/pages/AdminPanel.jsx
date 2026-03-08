import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserShield, FaUsers, FaChartLine, FaFileAlt, FaHistory, FaTrash, FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa';
import { API_BASE_URL } from "../config/api";

export default function AdminPanel() {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [activityLog, setActivityLog] = useState([]);
    const [truthReports, setTruthReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("overview");
    const [notification, setNotification] = useState(null); // { message, type }
    const [confirmAction, setConfirmAction] = useState(null); // { message, onConfirm, reportId }

    const navigate = useNavigate();

    useEffect(() => {
        const isAdmin = localStorage.getItem("isAdmin") === "true";
        if (!localStorage.getItem("isLoggedIn") || !isAdmin) {
            setNotification({ message: "Unauthorized Access. Redirecting...", type: "error" });
            setTimeout(() => navigate("/"), 2000);
            return;
        }
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        setLoading(true);
        
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/dashboard/`, {
                credentials: "include"
            });
            const data = await res.json();

            if (res.ok) {
                setStats(data.stats);
                setUsers(data.users);
                setActivityLog(data.activity_log);
                setTruthReports(data.truth_reports || []);
            } else {
                console.error("Admin fetch failed:", data.error);
                if (res.status === 403) navigate("/");
            }
        } catch (err) {
            console.error("Admin fetch error:", err);
        }
        setLoading(false);
    };

    const handleDeleteItem = async (type, id, message) => {
        setConfirmAction({
            message: message || `Are you sure you want to delete this ${type}? This action is permanent.`,
            onConfirm: async () => {
                
                try {
                    const res = await fetch(`${API_BASE_URL}/api/admin/delete-item/`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ type, id }),
                        credentials: "include"
                    });
                    const data = await res.json();

                    if (res.ok) {
                        setNotification({ message: `${type.charAt(0).toUpperCase() + type.slice(1)} deleted!`, type: "success" });
                        fetchAdminData();
                    } else {
                        setNotification({ message: data.error || "Deletion failed", type: "error" });
                    }
                } catch (err) {
                    console.error("Delete error:", err);
                    setNotification({ message: "Network error during deletion", type: "error" });
                }
                setConfirmAction(null);
                setTimeout(() => setNotification(null), 4000);
            }
        });
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh] animate-fade-in">
                <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="container-custom spacing-section animate-fade-in">
            {/* System Header */}
            <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-primary-100 pb-8">
                <div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 border border-primary-200 mb-4">
                        <FaUserShield className="text-primary-700" />
                        <span className="text-sm font-semibold text-primary-700">Admin Console</span>
                    </div>
                    <h1 className="hero-title mb-2">System <span className="text-gradient">Control</span></h1>
                    <p className="text-[#475569] font-medium">Core Intelligence & User Management System</p>
                </div>

                <div className="flex bg-[#FFF8F3] p-1.5 rounded-xl border border-[#FFE4D6]">
                    {[
                        { id: "overview", label: "Overview", icon: <FaChartLine /> },
                        { id: "users", label: "Users", icon: <FaUsers /> },
                        { id: "reports", label: "Reports", icon: <FaFileAlt /> },
                        { id: "activity", label: "Activity", icon: <FaHistory /> }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all pill-filter ${activeTab === tab.id
                                ? "bg-[#FFF3E8] text-primary-700 shadow-sm border border-[#E8CFC0] active"
                                : "text-[#475569] hover:text-neutral-900"}`}
                        >
                            {tab.icon}
                            <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Dashboard Layers */}
            {activeTab === "overview" && stats && (
                <div className="space-y-12">
                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { label: "Total Users", value: stats.total_users, desc: "Active Accounts", color: "text-primary-600" },
                            { label: "Total Analysis", value: stats.total_checks, desc: "Verification Events", color: "text-accent-600" },
                            { label: "Community Reports", value: stats.total_reports, desc: "Submitted Reports", color: "text-success" },
                        ].map((stat, i) => (
                            <div key={i} className="group bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover">
                                <p className="text-xs font-bold uppercase tracking-widest text-[#475569] mb-4">{stat.label}</p>
                                <p className={`text-5xl font-bold mb-2 tracking-tight ${stat.color}`}>{stat.value}</p>
                                <p className="text-[#475569] font-medium text-sm">{stat.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Quick Records Preview */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover">
                            <h3 className="section-title text-xl mb-6">Recent Users</h3>
                            <div className="space-y-4">
                                {users.slice(0, 5).map(u => (
                                    <div key={u.id} className="flex items-center justify-between p-4 bg-[#FFF8F3] rounded-xl border border-[#FFE4D6] hover:border-[#FFB088] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                                                {u.name ? u.name.charAt(0) : "N"}
                                            </div>
                                            <div>
                                                <p className="text-neutral-900 font-bold text-sm">{u.name}</p>
                                                <p className="text-[#475569] text-xs">{u.email}</p>
                                            </div>
                                        </div>
                                        <span className="text-[#475569] text-xs font-semibold">{u.joined}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-[#FFF3E8] rounded-2xl p-6 border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)] card-premium-hover">
                            <h3 className="section-title text-xl mb-6">Live Activity</h3>
                            <div className="space-y-4">
                                {activityLog.slice(0, 5).map(a => (
                                    <div key={a.id} className="p-4 bg-[#FFF8F3] rounded-xl border border-[#FFE4D6] hover:border-[#FFB088] transition-colors row-hover">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider
                                                ${a.result && a.result.toLowerCase().includes("fake") ? "bg-danger/10 text-danger border border-danger/20" :
                                                    a.result && a.result.toLowerCase().includes("real") ? "bg-success/10 text-success border border-success/20" :
                                                        "bg-neutral-200 text-neutral-600 border border-neutral-300"}`}>
                                                {a.result || "PENDING"}
                                            </span>
                                            <span className="text-[#475569] text-xs font-semibold">{a.user}</span>
                                        </div>
                                        <p className="text-[#475569] text-sm line-clamp-1 italic">"{a.text}"</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Users Table */}
            {activeTab === "users" && (
                <div className="bg-[#FFF3E8] rounded-2xl p-0 overflow-hidden border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#FFE4D6]/50 border-b border-[#FFE4D6]">
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Identity</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Role</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Joined</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Last Login</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#FFE4D6]">
                                {users.map(u => (
                                    <tr key={u.id} className="transition-colors row-hover">
                                        <td className="px-8 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center text-xs font-bold text-neutral-600">
                                                    {u.name ? u.name.charAt(0) : "U"}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-neutral-900 text-sm">{u.name || "UNIDENTIFIED"}</div>
                                                    <div className="text-neutral-500 text-xs">{u.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-4">
                                            {u.is_admin ? (
                                                <span className="badge badge-accent">Admin</span>
                                            ) : (
                                                <span className="badge bg-neutral-100 text-neutral-600 border-neutral-200">User</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-4 text-[#475569] text-sm">{u.joined}</td>
                                        <td className="px-8 py-4 text-[#475569] text-sm">{u.last_login}</td>
                                        <td className="px-8 py-4 text-right">
                                            <button
                                                onClick={() => handleDeleteItem("user", u.id, `Delete user "${u.name}"? This removes all their history and reports.`)}
                                                className="p-2 text-danger hover:bg-danger/10 rounded-lg transition-colors"
                                                title="Delete User"
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Reports Table */}
            {activeTab === "reports" && (
                <div className="bg-[#FFF3E8] rounded-2xl p-0 overflow-hidden border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#FFE4D6]/50 border-b border-[#FFE4D6]">
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Report Details</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Category</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Verification Result</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Submitted</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#FFE4D6]">
                                {truthReports.map(tr => (
                                    <tr key={tr.id} className="transition-colors row-hover">
                                        <td className="px-8 py-4">
                                            <div className="font-bold text-neutral-900 text-sm mb-1">{tr.title}</div>
                                            <div className="text-[#475569] text-xs uppercase tracking-wide">By: {tr.user}</div>
                                        </td>
                                        <td className="px-8 py-4">
                                            <span className="badge badge-primary">{tr.category}</span>
                                        </td>
                                        <td className="px-8 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide border
                                                ${tr.ai_prediction && tr.ai_prediction.toLowerCase().includes("fake") ? "bg-danger/10 text-danger border-danger/20" :
                                                    tr.ai_prediction && tr.ai_prediction.toLowerCase().includes("real") ? "bg-success/10 text-success border-success/20" :
                                                        "bg-neutral-100 text-neutral-600 border-neutral-200"}`}>
                                                {tr.ai_prediction || "PENDING"}
                                            </span>
                                        </td>
                                        <td className="px-8 py-4 text-[#475569] text-sm">{tr.date}</td>
                                        <td className="px-8 py-4 text-right">
                                            <button
                                                onClick={() => handleDeleteItem("report", tr.id, "Delete this community truth report?")}
                                                className="p-2 text-danger hover:bg-danger/10 rounded-lg transition-colors"
                                                title="Delete Report"
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Activity Log Table */}
            {activeTab === "activity" && (
                <div className="bg-[#FFF3E8] rounded-2xl p-0 overflow-hidden border border-[#E8CFC0] shadow-[0_4px_20px_rgba(255,140,66,0.08)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#FFE4D6]/50 border-b border-[#FFE4D6]">
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">User</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Content Snippet</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Verdict</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569]">Time</th>
                                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#475569] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#FFE4D6]">
                                {activityLog.map(a => (
                                    <tr key={a.id} className="transition-colors row-hover">
                                        <td className="px-8 py-4 font-bold text-neutral-900 text-sm">{a.user}</td>
                                        <td className="px-8 py-4">
                                            <p className="text-[#475569] text-sm italic line-clamp-1 max-w-sm">"{a.text}"</p>
                                        </td>
                                        <td className="px-8 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide border
                                                ${a.result && a.result.toLowerCase().includes("fake") ? "bg-danger/10 text-danger border-danger/20" :
                                                    a.result && a.result.toLowerCase().includes("real") ? "bg-success/10 text-success border-success/20" :
                                                        "bg-neutral-100 text-neutral-600 border-neutral-200"}`}>
                                                {a.result || "UNKNOWN"}
                                            </span>
                                        </td>
                                        <td className="px-8 py-4 text-[#475569] text-sm">{a.date}</td>
                                        <td className="px-8 py-4 text-right">
                                            <button
                                                onClick={() => handleDeleteItem("history", a.id, "Delete this analysis record from system history?")}
                                                className="p-2 text-danger hover:bg-danger/10 rounded-lg transition-colors"
                                                title="Delete Record"
                                            >
                                                <FaTrash />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Premium Confirmation Modal */}
            {confirmAction && (
                <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-[#FDF6F0] w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-[#E0C7B2] animate-scale-in">
                        <div className="bg-gradient-to-r from-red-600 to-red-800 p-8 text-center relative">
                            <div className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer transition-colors" onClick={() => setConfirmAction(null)}>
                                <FaTimes />
                            </div>
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4 border border-white/30 animate-float">
                                <FaExclamationCircle />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Confirm Action</h2>
                            <p className="text-white/80 text-sm">This operation is permanent and cannot be reversed.</p>
                        </div>

                        <div className="p-8 text-center">
                            <p className="text-[#475569] text-sm leading-relaxed mb-8 font-medium">
                                {confirmAction.message}
                            </p>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setConfirmAction(null)}
                                    className="btn btn-secondary flex-1 py-3 text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmAction.onConfirm}
                                    className="btn bg-red-600 hover:bg-red-700 text-white flex-1 py-3 text-sm shadow-lg font-bold"
                                >
                                    Yes, Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Professional Toast Notification */}
            {notification && (
                <div className={`fixed bottom-8 right-8 z-[300] flex items-center gap-4 p-5 rounded-2xl shadow-2xl border animate-slide-up max-w-md ${notification.type === 'success' ? "bg-[#FDF6F0] border-success/30 text-success" : "bg-red-50 border-red-200 text-red-700"
                    }`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${notification.type === 'success' ? "bg-success/10" : "bg-red-100"
                        }`}>
                        {notification.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                    </div>
                    <div className="flex-1">
                        <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
                            {notification.type === 'success' ? 'Admin Action' : 'System Error'}
                        </h4>
                        <p className="text-neutral-600 text-xs leading-relaxed">
                            {notification.message}
                        </p>
                    </div>
                    <button
                        onClick={() => setNotification(null)}
                        className="p-2 hover:bg-neutral-200/50 rounded-full transition-colors text-neutral-400"
                    >
                        <FaTimes size={14} />
                    </button>
                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-0 h-1 bg-current opacity-20 animate-loading-bar" style={{ width: '100%' }}></div>
                </div>
            )}
        </div>
    );
}
