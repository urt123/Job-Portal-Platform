import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ViewApplicants() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applicants, setApplicants] = useState([]);
  const [jobTitle, setJobTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchApplicants();
  }, [jobId]);

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/applications/job/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch");
      setApplicants(data.applications || []);
      if (data.applications?.[0]?.job?.title) {
        setJobTitle(data.applications[0].job.title);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/applications/${applicationId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update");
      setApplicants(prev =>
        prev.map(app => app._id === applicationId ? { ...app, status } : app)
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const statusBadge = (status) => {
    const colors = {
      pending: { bg: "#fef9c3", color: "#854d0e" },
      reviewed: { bg: "#dbeafe", color: "#1e40af" },
      shortlisted: { bg: "#ede9fe", color: "#5b21b6" },
      accepted: { bg: "#dcfce7", color: "#166534" },
      rejected: { bg: "#fee2e2", color: "#991b1b" },
    };
    const c = colors[status] || colors.pending;
    return (
      <span style={{ background: c.bg, color: c.color, padding: "4px 12px", borderRadius: "100px", fontSize: "12px", fontWeight: "600", textTransform: "capitalize" }}>
        {status}
      </span>
    );
  };

  if (loading) return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "32px", height: "32px", border: "4px solid #0d9488", borderTop: "4px solid transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }}></div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: "80vh", backgroundColor: "#f9fafb", padding: "32px 16px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* Header */}
        <button
          onClick={() => navigate("/employer-dashboard")}
          style={{ background: "none", border: "none", color: "#0d9488", cursor: "pointer", fontSize: "14px", marginBottom: "16px" }}
        >
          ← Back to Dashboard
        </button>

        <h1 style={{ fontSize: "26px", fontWeight: "700", color: "#111827", marginBottom: "4px" }}>
          Applicants for: {jobTitle || "Loading..."}
        </h1>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>
          Total: {applicants.length} applicant{applicants.length !== 1 ? "s" : ""}
        </p>

        {error && (
          <div style={{ background: "#fee2e2", border: "1px solid #fecaca", borderRadius: "8px", padding: "16px", color: "#991b1b", marginBottom: "16px" }}>
            {error}
          </div>
        )}

        {applicants.length === 0 && !error ? (
          <div style={{ background: "white", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "48px", textAlign: "center" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📭</div>
            <h2 style={{ fontSize: "18px", fontWeight: "600", color: "#111827" }}>No applicants yet</h2>
            <p style={{ color: "#6b7280", marginTop: "8px" }}>Share your job listing to attract candidates.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {applicants.map((app) => (
              <div key={app._id} style={{ background: "white", borderRadius: "12px", border: "1px solid #e5e7eb", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>

                {/* Top row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#0d9488", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px" }}>
                      {app.applicant?.name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div>
                      <p style={{ fontWeight: "600", color: "#111827", fontSize: "16px" }}>{app.applicant?.name || "Unknown"}</p>
                      <p style={{ color: "#6b7280", fontSize: "13px" }}>{app.applicant?.email}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {statusBadge(app.status)}
                    <span style={{ color: "#9ca3af", fontSize: "12px" }}>
                      Applied: {new Date(app.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                </div>

                {/* Cover Letter */}
                <div style={{ background: "#f9fafb", borderRadius: "8px", padding: "16px", marginBottom: "16px" }}>
                  <p style={{ fontSize: "11px", fontWeight: "700", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>Cover Letter</p>
                  <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.6" }}>{app.coverLetter}</p>
                </div>

                {/* Actions Row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                  {/* Resume */}
                  {app.resume && (
                    <a
                      href={app.resume}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: "6px", background: "#f0fdfa", color: "#0d9488", padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", fontWeight: "600" }}
                    >
                      📄 View Resume
                    </a>
                  )}

                  {/* Status Buttons */}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {["shortlisted", "accepted", "rejected"].map((status) => {
                      const colors = {
                        shortlisted: { bg: "#ede9fe", color: "#5b21b6", hover: "#7c3aed" },
                        accepted: { bg: "#dcfce7", color: "#166534", hover: "#16a34a" },
                        rejected: { bg: "#fee2e2", color: "#991b1b", hover: "#dc2626" },
                      };
                      const c = colors[status];
                      const isActive = app.status === status;
                      return (
                        <button
                          key={status}
                          onClick={() => updateStatus(app._id, status)}
                          disabled={updatingId === app._id || isActive}
                          style={{
                            padding: "8px 16px",
                            borderRadius: "8px",
                            border: isActive ? `2px solid ${c.hover}` : "2px solid transparent",
                            background: isActive ? c.bg : "#f3f4f6",
                            color: isActive ? c.color : "#6b7280",
                            fontSize: "12px",
                            fontWeight: "600",
                            cursor: isActive ? "default" : "pointer",
                            textTransform: "capitalize",
                            opacity: updatingId === app._id ? 0.5 : 1,
                          }}
                        >
                          {updatingId === app._id ? "..." : isActive ? `✓ ${status}` : status}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}