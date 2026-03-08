import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";

export default function Navbar() {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Dashboard", path: "/dashboard" },
    isAdmin && { name: "Admin Panel", path: "/admin-panel" },
    { name: "Community Reports", path: "/truth-report" },
    { name: "Voice Summary", path: "/news-voice" },
    { name: "NewsHub", path: "/newshub" },
    { name: "InfoShield", path: "/infoshield" },
  ].filter(Boolean);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    localStorage.removeItem("isAdmin");
    window.location.href = "/";
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 flex items-center px-6">
      <div className="w-full flex justify-between items-center">
        {/* Logo */}
        {/* Logo */}
        <Link to="/" className="flex items-center group relative hover:opacity-90 transition-opacity">
          <div className="group-hover:animate-float-subtle transition-transform duration-500">
            <Logo size="w-9 h-9" textClass="text-xl" />
          </div>
        </Link>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 text-sm font-semibold nav-link-premium ${location.pathname === link.path
                ? "text-accent-500 active"
                : "text-neutral-700 hover:text-primary-600"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="text-sm font-semibold text-neutral-700 hover:text-danger transition-colors duration-200"
            >
              Sign Out
            </button>
          ) : (
            <>
              <Link
                to="/signup"
                className="btn btn-primary btn-premium"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
