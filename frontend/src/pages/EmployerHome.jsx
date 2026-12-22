import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaUsers,
  FaChartLine,
  FaBuilding,
  FaFileAlt,
} from "react-icons/fa";

const EmployerHome = ({ initialPage = "home" }) => {
  const navigate = useNavigate();
  const [page, setPage] = useState(initialPage);

  const auth = useAuth();
  const isAuthenticated = auth?.isAuthenticated;
  const logout = auth?.logout;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handlePostJobClick = () => {
    if (isAuthenticated) {
      navigate("/post-job");
    } else {
      navigate("/register");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap');

        /* Force normal text rendering even if a global icon font is loaded */
        .employer-home,
        .employer-home *,
        .employer-home button,
        .employer-home input,
        .employer-home select,
        .employer-home textarea {
          font-family: Poppins, Arial, Helvetica, sans-serif !important;
          font-style: normal;
          font-variant: normal;
        }

        .employer-home svg,
        .employer-home svg * {
          font-family: initial !important;
        }

        .employer-home button {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>

      <div className="employer-home"
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        fontFamily:
          "Poppins, Arial, Helvetica, sans-serif",
        color: "#1a1a2e",
      }}
    >
      

      {/* ================= HOME PAGE ================= */}
      {page === "home" && (
        <>
          {/* ================= HERO ================= */}
          <section
            style={{
              position: "relative",
              minHeight: "620px",
              backgroundImage:
                "url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              alignItems: "center",
              overflow: "hidden",
            }}
          >
            {/* DARK OVERLAY - similar to job seeker homepage */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(135deg, rgba(13,13,26,0.88), rgba(26,26,46,0.78), rgba(15,52,96,0.72))",
                backdropFilter: "blur(2px)",
              }}
            />

            {/* HERO CONTENT */}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                maxWidth: "1150px",
                margin: "0 auto",
                padding: "80px 40px",
              }}
            >
              <div
                style={{
                  maxWidth: "720px",
                }}
              >
                {/* SMALL LABEL */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "22px",
                    padding: "8px 15px",
                    borderRadius: "30px",
                    background: "rgba(13,148,136,0.15)",
                    border: "1px solid rgba(45,212,191,0.35)",
                    color: "#5eead4",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.3px",
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      background: "#2dd4bf",
                      borderRadius: "50%",
                    }}
                  />
                  Trusted Hiring Platform
                </div>

                {/* HEADING */}
                <h1
                  style={{
                    fontSize: "52px",
                    lineHeight: 1.12,
                    fontWeight: 800,
                    color: "#ffffff",
                    margin: "0 0 22px",
                    letterSpacing: "-1.5px",
                  }}
                >
                  Hire The Perfect Talent
                  <br />
                  <span style={{ color: "#f97316" }}>
                    For Your Company
                  </span>
                </h1>

                {/* DESCRIPTION */}
                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.8,
                    fontWeight: 400,
                    color: "#cbd5e1",
                    margin: "0 0 32px",
                    maxWidth: "620px",
                  }}
                >
                  Find skilled candidates faster, manage job posts easily,
                  and grow your team with our professional employer platform.
                </p>

                {/* BUTTON */}
                <div
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                  }}
                >
                  <button
                    onClick={handlePostJobClick}
                    style={{
                      background: "#f97316",
                      border: "none",
                      color: "#ffffff",
                      padding: "14px 28px",
                      fontSize: "14px",
                      fontWeight: 700,
                      cursor: "pointer",
                      borderRadius: "9px",
                      boxShadow: "0 10px 25px rgba(249,115,22,0.25)",
                    }}
                  >
                    Post A Job
                  </button>

                  <button
                    onClick={() => navigate("/employer-dashboard")}
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.25)",
                      color: "#ffffff",
                      padding: "13px 25px",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      borderRadius: "9px",
                    }}
                  >
                    My Jobs
                  </button>
                </div>
              </div>

              {/* HERO BOTTOM STATS */}
              <div
                style={{
                  marginTop: "65px",
                  display: "flex",
                  gap: "55px",
                  flexWrap: "wrap",
                }}
              >
                {[
                  ["1,250+", "Jobs Posted"],
                  ["850+", "Companies"],
                  ["12k+", "Candidates"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "#0d9488",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: 800,
                      }}
                    >
                      ✓
                    </div>

                    <div>
                      <div
                        style={{
                          color: "#ffffff",
                          fontSize: "19px",
                          fontWeight: 700,
                        }}
                      >
                        {value}
                      </div>

                      <div
                        style={{
                          color: "#94a3b8",
                          fontSize: "12px",
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= FEATURES ================= */}
          <section
            style={{
              padding: "80px 20px",
              background: "#ffffff",
            }}
          >
            <div
              style={{
                maxWidth: "1100px",
                margin: "0 auto",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "45px",
                }}
              >
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: "8px",
                  }}
                >
                  Powerful Tools
                </p>

                <h2
                  style={{
                    fontSize: "32px",
                    fontWeight: 800,
                    color: "#1a1a2e",
                    margin: "0 0 10px",
                  }}
                >
                  Employer Dashboard Features
                </h2>

                <p
                  style={{
                    fontSize: "14px",
                    color: "#64748b",
                    margin: 0,
                  }}
                >
                  Everything an employer needs to manage hiring smoothly.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "20px",
                }}
              >
                {[
                  {
                    icon: <FaFileAlt size={23} />,
                    title: "Create Job Posts",
                    desc: "Easily publish job vacancies with title, salary, location, and required skills.",
                  },
                  {
                    icon: <FaUsers size={23} />,
                    title: "Manage Applicants",
                    desc: "View candidate profiles, resumes, application status, and shortlist applicants.",
                  },
                  {
                    icon: <FaChartLine size={23} />,
                    title: "Track Applications",
                    desc: "Monitor how many candidates applied and analyze hiring performance.",
                  },
                  {
                    icon: <FaBuilding size={23} />,
                    title: "Company Profile",
                    desc: "Show your company information, logo, description, and job openings.",
                  },
                ].map((f) => (
                  <div
                    key={f.title}
                    style={{
                      background: "#ffffff",
                      padding: "30px 24px",
                      borderRadius: "14px",
                      border: "1px solid #e5e7eb",
                      boxShadow: "0 8px 30px rgba(15,23,42,0.05)",
                    }}
                  >
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        background: "#f0fdfa",
                        color: "#0d9488",
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "20px",
                      }}
                    >
                      {f.icon}
                    </div>

                    <h3
                      style={{
                        fontSize: "16px",
                        margin: "0 0 10px",
                        color: "#1a1a2e",
                        fontWeight: 700,
                      }}
                    >
                      {f.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "13px",
                        color: "#64748b",
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {f.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= STATS ================= */}
          <section
            style={{
              padding: "55px 20px",
              background:
                "linear-gradient(135deg, #0d0d1a 0%, #1a1a2e 50%, #0f3460 100%)",
            }}
          >
            <div
              style={{
                maxWidth: "1000px",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                textAlign: "center",
              }}
            >
              {[
                ["1,250+", "Jobs Posted"],
                ["850+", "Companies"],
                ["12k+", "Candidates"],
                ["95%", "Hiring Success"],
              ].map(([value, label]) => (
                <div key={label}>
                  <h2
                    style={{
                      fontSize: "35px",
                      fontWeight: 800,
                      color: "#ffffff",
                      margin: "0 0 5px",
                    }}
                  >
                    {value}
                  </h2>

                  <p
                    style={{
                      fontSize: "13px",
                      color: "#94a3b8",
                      margin: 0,
                    }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ================= CTA ================= */}
          <section
            style={{
              padding: "80px 20px",
              background: "#f8fafc",
              textAlign: "center",
            }}
          >
            <div
              style={{
                maxWidth: "700px",
                margin: "0 auto",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#f97316",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "10px",
                }}
              >
                Start Hiring
              </p>

              <h2
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#1a1a2e",
                  margin: "0 0 12px",
                }}
              >
                Ready To Hire The Best Talent?
              </h2>

              <p
                style={{
                  fontSize: "14px",
                  color: "#64748b",
                  margin: "0 0 26px",
                }}
              >
                Start posting jobs today and connect with qualified
                candidates.
              </p>

              <button
                onClick={handlePostJobClick}
                style={{
                  background: "#f97316",
                  border: "none",
                  color: "#ffffff",
                  padding: "14px 30px",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  borderRadius: "9px",
                  boxShadow: "0 8px 20px rgba(249,115,22,0.2)",
                }}
              >
                Get Started
              </button>
            </div>
          </section>

          {/* ================= FOOTER ================= */}
          <footer
            style={{
              background: "#0d0d1a",
              color: "#94a3b8",
              textAlign: "center",
              padding: "22px 10px",
              fontSize: "12px",
            }}
          >
            <p style={{ margin: 0 }}>
              © 2026 JobPortal. All Rights Reserved.
            </p>
          </footer>
        </>
      )}

      {/* ================= ABOUT PAGE ================= */}
      {page === "about" && (
        <>
          {/* ABOUT HERO */}
          <section
            style={{
              padding: "90px 20px",
              textAlign: "center",
              background:
                "linear-gradient(135deg, #0d0d1a 0%, #1a1a2e 50%, #0f3460 100%)",
            }}
          >
            <div
              style={{
                maxWidth: "800px",
                margin: "0 auto",
              }}
            >
              <h1
                style={{
                  fontSize: "44px",
                  fontWeight: 800,
                  color: "#ffffff",
                  margin: "0 0 15px",
                }}
              >
                About Us
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  color: "#94a3b8",
                  margin: 0,
                }}
              >
                Connecting talent with opportunity across Bangladesh and
                beyond.
              </p>
            </div>
          </section>

          {/* MISSION */}
          <section
            style={{
              padding: "75px 20px",
              background: "#ffffff",
            }}
          >
            <div
              style={{
                maxWidth: "1100px",
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "60px",
                alignItems: "center",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "10px",
                  }}
                >
                  Our Mission
                </p>

                <h2
                  style={{
                    fontSize: "32px",
                    fontWeight: 800,
                    color: "#1a1a2e",
                    marginBottom: "18px",
                  }}
                >
                  Good Life Begins With A Good Company
                </h2>

                <p
                  style={{
                    fontSize: "15px",
                    color: "#64748b",
                    lineHeight: 1.8,
                    marginBottom: "16px",
                  }}
                >
                  We believe that the right job can transform a person's
                  life. Our platform is built to make the job search process
                  simple, transparent, and effective for everyone.
                </p>

                <p
                  style={{
                    fontSize: "15px",
                    color: "#64748b",
                    lineHeight: 1.8,
                    marginBottom: "24px",
                  }}
                >
                  From fresh graduates to experienced professionals, we help
                  thousands of people find meaningful careers every day across
                  Bangladesh.
                </p>

                <button
                  onClick={handlePostJobClick}
                  style={{
                    background: "#f97316",
                    border: "none",
                    color: "#ffffff",
                    padding: "12px 24px",
                    fontSize: "13px",
                    fontWeight: 700,
                    cursor: "pointer",
                    borderRadius: "8px",
                  }}
                >
                  Post Your First Job
                </button>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                {[
                  ["12k+", "Clients Worldwide"],
                  ["20k+", "Active Resumes"],
                  ["18k+", "Companies"],
                  ["95%", "Success Rate"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    style={{
                      background: "#f8fafc",
                      borderRadius: "14px",
                      padding: "28px 20px",
                      textAlign: "center",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: 800,
                        color: "#f97316",
                        marginBottom: "7px",
                      }}
                    >
                      {value}
                    </div>

                    <div
                      style={{
                        fontSize: "13px",
                        color: "#64748b",
                      }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* WHY US */}
          <section
            style={{
              padding: "75px 20px",
              background: "#f8fafc",
            }}
          >
            <div
              style={{
                maxWidth: "1100px",
                margin: "0 auto",
              }}
            >
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "45px",
                }}
              >
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#f97316",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginBottom: "8px",
                  }}
                >
                  Why Choose Us
                </p>

                <h2
                  style={{
                    fontSize: "32px",
                    fontWeight: 800,
                    color: "#1a1a2e",
                    margin: 0,
                  }}
                >
                  Create A Better Future For Yourself
                </h2>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "22px",
                }}
              >
                {[
                  {
                    icon: "🎯",
                    title: "Targeted Job Matches",
                    desc: "Our smart algorithm matches you with jobs that fit your skills, experience, and career goals perfectly.",
                  },
                  {
                    icon: "🚀",
                    title: "Fast & Easy Apply",
                    desc: "Apply to multiple jobs with a single click. No repetitive forms, no wasted time.",
                  },
                  {
                    icon: "📊",
                    title: "Track Your Progress",
                    desc: "Monitor your applications in real-time and stay updated on every step of the hiring process.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      background: "#ffffff",
                      borderRadius: "14px",
                      padding: "28px",
                      border: "1px solid #e5e7eb",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "32px",
                        marginBottom: "15px",
                      }}
                    >
                      {item.icon}
                    </div>

                    <h3
                      style={{
                        fontWeight: 700,
                        fontSize: "16px",
                        marginBottom: "9px",
                        color: "#1a1a2e",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        fontSize: "13px",
                        color: "#64748b",
                        lineHeight: 1.8,
                        margin: 0,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* TEAM */}
          <section
            style={{
              padding: "75px 20px",
              background: "#1a1a2e",
            }}
          >
            <div
              style={{
                maxWidth: "1100px",
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#f97316",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "8px",
                }}
              >
                Our Team
              </p>

              <h2
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#ffffff",
                  marginBottom: "45px",
                }}
              >
                The People Behind JobPortal
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: "20px",
                }}
              >
                {[
                  {
                    name: "Umme Rubaiya",
                    role: "CEO & Founder",
                    avatar: "UR",
                  },
                  {
                    name: "Syed Tahmid",
                    role: "Head of Design",
                    avatar: "ST",
                  },
                  {
                    name: "Tanvir Hossain",
                    role: "Lead Developer",
                    avatar: "TH",
                  },
                  {
                    name: "Sumaiya Khan",
                    role: "HR Manager",
                    avatar: "SK",
                  },
                ].map((member) => (
                  <div
                    key={member.name}
                    style={{
                      borderRadius: "14px",
                      padding: "26px",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                        margin: "0 auto 16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                        fontWeight: 700,
                        fontSize: "16px",
                        background: "#f97316",
                      }}
                    >
                      {member.avatar}
                    </div>

                    <h3
                      style={{
                        fontWeight: 700,
                        color: "#ffffff",
                        fontSize: "16px",
                        margin: 0,
                      }}
                    >
                      {member.name}
                    </h3>

                    <p
                      style={{
                        fontSize: "12px",
                        color: "#94a3b8",
                        marginTop: "8px",
                        marginBottom: 0,
                      }}
                    >
                      {member.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          
        </>
      )}
      </div>
    </>
  );
};

export default EmployerHome;