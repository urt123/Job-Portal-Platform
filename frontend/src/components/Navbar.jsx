import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API from "../api/axios";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  const auth = useAuth();
  const user = auth?.user;
  const isAuthenticated = auth?.isAuthenticated;
  const logout = auth?.logout;

  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/employer-login";

  const isEmployer = user?.role === "employer";
  const isJobSeeker = user?.role === "jobseeker";

  // =========================================================
  // NOTIFICATIONS
  // =========================================================

  useEffect(() => {
    // Always clear old notifications when user/role changes
    setNotifications([]);
    setShowNotif(false);

    if (!isAuthenticated || !user) return;

    fetchNotifications();

    const interval = setInterval(fetchNotifications, 30000);

    return () => clearInterval(interval);
  }, [isAuthenticated, user?.role]);

  const fetchNotifications = async () => {
    try {
      // -------------------------------------------------------
      // JOB SEEKER NOTIFICATIONS
      // -------------------------------------------------------
      if (user?.role === "jobseeker") {
        const res = await API.get("/applications");

        const apps = res.data.applications || [];

        const notifs = apps
          .filter((a) => a.status !== "pending")
          .map((a) => ({
            id: a._id,
            message: `Your application for "${a.job?.title || "a job"}" at ${
              a.job?.company || "the company"
            } is ${a.status}`,
            status: a.status,
            read: false,
          }));

        setNotifications(notifs);
        return;
      }

      // -------------------------------------------------------
      // EMPLOYER NOTIFICATIONS
      // -------------------------------------------------------
      if (user?.role === "employer") {
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/jobs/my-jobs",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!res.ok) {
          setNotifications([]);
          return;
        }

        const data = await res.json();

        const jobs = data.jobs || [];

        const totalApps = jobs.reduce(
          (sum, job) => sum + (job.applications || 0),
          0
        );

        if (totalApps > 0) {
          setNotifications([
            {
              id: "employer-applications",
              message: `You have ${totalApps} application(s) across your job listings.`,
              status: "info",
              read: false,
            },
          ]);
        } else {
          setNotifications([]);
        }
      }
    } catch (error) {
      console.error("Notification error:", error);
      setNotifications([]);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const statusColor = (status) => {
    switch (status) {
      case "accepted":
        return "#16a34a";

      case "rejected":
        return "#dc2626";

      case "shortlisted":
        return "#7c3aed";

      case "reviewed":
        return "#2563eb";

      default:
        return "#0d9488";
    }
  };

  // =========================================================
  // NAVIGATION LINKS
  // =========================================================

  const authPageLinks = [
    { label: "Home", path: "/" },
    { label: "Employer", path: "/employer" },
  ];

  const publicLinks = [
    { label: "Home", path: "/" },
    { label: "Find Jobs", path: "/jobs" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const jobSeekerLinks = [
    { label: "Home", path: "/" },
    { label: "Find Jobs", path: "/jobs" },
    { label: "About", path: "/employer/about" },
    { label: "Contact", path: "/contact" },
  ];

  // IMPORTANT:
  // Employer Home MUST be /employer
  const employerLinks = [
    { label: "Home", path: "/employer" },
    { label: "About", path: "/about" },
    { label: "My Jobs", path: "/employer-dashboard" },
  ];

  const activeLinks = isAuthPage
    ? authPageLinks
    : isEmployer
    ? employerLinks
    : isJobSeeker
    ? jobSeekerLinks
    : publicLinks;

  const isActive = (path) => location.pathname === path;

  // =========================================================
  // LOGOUT
  // =========================================================

  const handleLogout = () => {
    setNotifications([]);
    setShowNotif(false);

    logout();

    navigate("/");
  };

  // =========================================================
  // BELL
  // =========================================================

  const BellIcon = () => (
    <div className="relative">
      <button
        onClick={() => {
          setShowNotif((prev) => !prev);

          if (!showNotif) {
            markAllRead();
          }
        }}
        className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
        aria-label="Notifications"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0d9488"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown */}
      {showNotif && (
        <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <span className="font-semibold text-sm text-gray-800">
              Notifications
            </span>

            <button
              onClick={() => setShowNotif(false)}
              className="text-gray-400 hover:text-gray-600 text-lg"
            >
              ✕
            </button>
          </div>

          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-400 text-sm">
                No notifications yet
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className="px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                      style={{
                        background: statusColor(notif.status),
                      }}
                    />

                    <p className="text-sm text-gray-700 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer link depends on role */}
          {notifications.length > 0 && (
            <div className="px-4 py-2 border-t border-gray-100 text-center">
              {isJobSeeker && (
                <Link
                  to="/my-applications"
                  onClick={() => setShowNotif(false)}
                  className="text-xs text-teal-600 font-semibold hover:underline"
                >
                  View All Applications →
                </Link>
              )}

              {isEmployer && (
                <Link
                  to="/employer-dashboard"
                  onClick={() => setShowNotif(false)}
                  className="text-xs text-teal-600 font-semibold hover:underline"
                >
                  View Dashboard →
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );

  // =========================================================
  // NAVBAR UI
  // =========================================================

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to={isEmployer ? "/employer" : "/"}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 bg-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">
                JP
              </span>
            </div>

            <span className="text-xl font-bold text-gray-900">
              Job<span className="text-teal-500">Portal</span>
            </span>
          </Link>

          {/* CENTER LINKS */}
          <div
            className={`hidden md:flex items-center gap-6 ${
              isAuthPage
                ? "absolute left-1/2 -translate-x-1/2"
                : ""
            }`}
          >
            {activeLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? "text-teal-600"
                    : "text-gray-600 hover:text-teal-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* RIGHT SIDE */}
          {!isAuthPage && (
            <div className="hidden md:flex items-center gap-3">

              {/* EMPLOYER */}
              {isEmployer && (
                <div className="flex items-center gap-4">

                  <Link
                    to="/post-job"
                    className="bg-teal-500 hover:bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                  >
                    Post A Job
                  </Link>

                  <BellIcon />

                  <button
                    onClick={handleLogout}
                    className="text-sm text-red-500 hover:text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}

              {/* JOB SEEKER */}
              {isJobSeeker && (
                <div className="flex items-center gap-3">

                  <BellIcon />

                  <Link
                    to="/my-applications"
                    className="text-sm font-medium text-gray-600 hover:text-teal-600"
                  >
                    My Applications
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="text-sm text-red-500 hover:text-red-600"
                  >
                    Logout
                  </button>
                </div>
              )}

              {/* PUBLIC */}
              {!isEmployer && !isJobSeeker && (
                <>
                  <Link
                    to="/employer"
                    className="text-sm font-medium text-gray-600 hover:text-teal-600 px-4 py-2"
                  >
                    Employer
                  </Link>

                  <Link
                    to="/login"
                    className="text-sm font-medium text-gray-600 hover:text-teal-600 px-4 py-2"
                  >
                    Sign In
                  </Link>

                  <Link
                    to="/register"
                    className="text-sm font-semibold bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-lg transition-colors"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          )}

          {/* MOBILE */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="text-xl">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100">
            {activeLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {isEmployer && (
              <>
                <Link
                  to="/post-job"
                  className="block px-3 py-2.5 text-sm font-semibold text-teal-600"
                  onClick={() => setMenuOpen(false)}
                >
                  Post A Job
                </Link>

                <button
                  onClick={handleLogout}
                  className="block px-3 py-2.5 text-sm font-medium text-red-500"
                >
                  Logout
                </button>
              </>
            )}

            {isJobSeeker && (
              <button
                onClick={handleLogout}
                className="block px-3 py-2.5 text-sm font-medium text-red-500"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;