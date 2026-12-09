/*/ eslint-disable no-unused-vars */
/*/ eslint-disable no-unused-vars */
/*/ eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { useInterview } from "../hook/useInterview";
import "../style/home.scss";
import { Link, useNavigate } from "react-router";
import LogoutButton from "../../auth/components/LogoutButton";
import { toast } from "react-toastify";

const Home = () => {
  const { loading, generateReport, getReports, reports } = useInterview();
  // inside Home, after the useInterview() line:
useEffect(() => {
  getReports();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const navigate = useNavigate();
  const resumeInputRef = useRef();
  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    try {
      const data = await toast.promise(
        generateReport({
          jobDescription,
          selfDescription,
          resumeFile,
        }),
        {
          pending: "Generating your interview strategy...",
          success: "Your interview strategy is ready!",
          error: "Couldn't generate your strategy. Please try again.",
        },
      );
      if (!data?._id) return;
      navigate(`/interview/${data._id}`);
    } catch {
      return;
    }
  };
  if (loading) {
    return (
      <main className="loading-screen">
        <section className="loading-card" role="status" aria-live="polite">
          <div className="loading-spinner" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="loading-eyebrow">Interview prep</span>
          <h1>Generating your AI response</h1>
          <p>Our AI is preparing your personalized interview insights.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="home">
      <section className="plan-builder" aria-labelledby="plan-heading">
        <div className="home-toolbar">
          <Link className="home-brand" to="/">
            Interview prep
          </Link>
          <LogoutButton />
        </div>
        <div className="plan-intro">
          <h1 id="plan-heading">
            Create Your Custom <span>Interview Plan</span>
          </h1>
          <p>
            Let our AI analyze the job requirements and your unique profile to
            <br className="desktop-break" /> build a winning strategy.
          </p>
        </div>

        <div className="plan-card">
          <div className="plan-fields">
            <section className="job-panel" aria-labelledby="job-heading">
              <div className="panel-heading">
                <h2 id="job-heading">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <rect x="2.5" y="6" width="15" height="11" rx="1.5" />
                    <path d="M7 6V4h6v2M2.5 10h15M10 9v2" />
                  </svg>
                  Target Job Description
                </h2>
                <span className="required-tag">Required</span>
              </div>
              <div className="job-description-field">
                <textarea
                  onChange={(e) => {
                    setJobDescription(e.target.value);
                  }}
                  aria-labelledby="job-heading"
                  maxLength={6000}
                  placeholder={
                    "Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'"
                  }
                />
                <span className="character-count">0 / 6000 chars</span>
              </div>
            </section>

            <section
              className="profile-panel"
              aria-labelledby="profile-heading"
            >
              <div className="panel-heading">
                <h2 id="profile-heading">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="10" cy="6" r="2.6" />
                    <path d="M4.5 16v-1.3a5.5 5.5 0 0 1 11 0V16z" />
                  </svg>
                  Your Profile
                </h2>
              </div>

              <div className="resume-section">
                <div className="resume-label">
                  <span>Upload Resume</span>
                  <span className="best-results-tag">Best results</span>
                </div>
                <label className="upload-zone" htmlFor="resume">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 18.5H5.5a3.5 3.5 0 0 1-.7-6.9A6.2 6.2 0 0 1 16.7 9a4.8 4.8 0 0 1 1.8 9.4H17" />
                    <path d="M12 20V11m0 0-3.5 3.5M12 11l3.5 3.5" />
                  </svg>
                  <strong>Click to upload or drag &amp; drop</strong>
                  <span>only PDF (Max 3MB)</span>
                </label>
                <input
                  className="visually-hidden"
                  ref={resumeInputRef}
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                />
              </div>

              <div className="or-divider">
                <span>OR</span>
              </div>

              <div className="self-description">
                <label htmlFor="self-description">Quick Self-Description</label>
                <textarea
                  onChange={(e) => {
                    setSelfDescription(e.target.value);
                  }}
                  id="self-description"
                  name="selfDescription"
                  placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                />
              </div>

              <div className="profile-notice">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="10" cy="10" r="8" />
                  <path d="M10 9v4M10 6.5h.01" />
                </svg>
                <p>
                  Either a <strong>Resume</strong> or a{" "}
                  <strong>Self-Description</strong> is required to generate a
                  personalized plan.
                </p>
              </div>
            </section>
          </div>
          <footer className="plan-footer">
            <p>
              AI-Powered Strategy Generation <span>·</span> Approx 30s
            </p>
            <button
              onClick={handleGenerateReport}
              className="button primary-button generate-button"
              type="button"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m10 2 2 5.5 5.5 2-5.5 2L10 17l-2-5.5-5.5-2 5.5-2L10 2Z" />
              </svg>
              Generate My Interview Strategy
            </button>
          </footer>

          {/* Recent reports list */}
          {reports.length > 0 && (
            <section
              className="recent-reports"
              aria-labelledby="recent-heading"
            >
              <h2 id="recent-heading">Recent Reports</h2>
              <ul className="recent-reports-list">
                {reports.map((report) => (
                  <li key={report._id}>
                    <a href={`/interview/${report._id}`}>{report.title}</a>
                    <p className="report-date">
                      Generated on:
                      {new Date(report.createdAt).toLocaleDateString()}
                    </p>
                    <p className="match-score">
                      Match Score: {report.matchScore}%
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;
