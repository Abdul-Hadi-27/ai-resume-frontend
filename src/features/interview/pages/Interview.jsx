import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import "../style/interview.scss";
import { useInterview } from "../hook/useInterview";
import LogoutButton from "../../auth/components/LogoutButton";
import { toast } from "react-toastify";

const sections = [
  { id: "technical", label: "Technical questions" },
  { id: "behavioral", label: "Behavioral questions" },
  { id: "roadmap", label: "Road map" },
];

const Interview = () => {
  const { interviewId } = useParams();
  const { report, getReportById, getReports, getResumePdf } = useInterview();
  const [activeSection, setActiveSection] = useState("technical");
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState("");

  useEffect(() => {
    if (interviewId) getReportById(interviewId);
    else getReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interviewId]);

  const interview = report;

  const questions =
    activeSection === "behavioral"
      ? interview?.behaviourQuestions
      : interview?.technicalQuestions;
  const skillGaps = interview?.skillGaps ?? [];
  const preparationPlan = interview?.preparationPlan ?? [];

  const handleGenerateResumePdf = async () => {
    if (!interview?._id || isGeneratingPdf) return;

    setIsGeneratingPdf(true);
    setPdfStatus("");
    try {
      const pdf = await toast.promise(
        getResumePdf({ interviewReportId: interview._id }),
        {
          pending: "Creating your tailored resume...",
          success: "Your tailored resume is ready and downloading.",
          error: "We couldn't generate your resume. Please try again.",
        },
      );
      setPdfStatus(
        pdf
          ? "Your tailored resume is ready and downloading."
          : "We couldn't generate your resume. Please try again.",
      );
    } catch {
      setPdfStatus("We couldn't generate your resume. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <main className="interview-page">
      <section className="interview-workspace" aria-label="Interview results">
        <nav className="interview-sidebar" aria-label="Interview sections">
          <Link className="interview-brand" to="/">
            <span className="interview-brand-mark" aria-hidden="true">
              AI
            </span>
            <span>Interview prep</span>
          </Link>

          <div className="interview-navigation">
            {sections.map((section) => (
              <button
                className={`interview-nav-button${activeSection === section.id ? " is-active" : ""}`}
                key={section.id}
                type="button"
                aria-pressed={activeSection === section.id}
                onClick={() => setActiveSection(section.id)}
              >
                <span>{section.label}</span>
                <span className="interview-nav-count">
                  {section.id === "technical"
                    ? (interview?.technicalQuestions?.length ?? 0)
                    : section.id === "behavioral"
                      ? (interview?.behaviourQuestions?.length ?? 0)
                      : preparationPlan.length}
                </span>
              </button>
            ))}
          </div>

          {typeof interview?.matchScore === "number" && (
            <div className="match-score">
              <span className="match-score-label">Profile match</span>
              <strong>{interview.matchScore}%</strong>
              <span className="match-score-track" aria-hidden="true">
                <span
                  style={{
                    width: `${Math.min(Math.max(interview.matchScore, 0), 100)}%`,
                  }}
                />
              </span>
            </div>
          )}
          <LogoutButton />
        </nav>

        <section className="interview-content" aria-live="polite">
          {activeSection === "roadmap" ? (
            <>
              <header className="interview-content-header">
                <span className="interview-eyebrow">Your preparation plan</span>
                <h1>7-day road map</h1>
                <p>A focused plan to help you prepare with confidence.</p>
              </header>
              {preparationPlan.length > 0 ? (
                <div className="roadmap-list">
                  {preparationPlan.map((day) => (
                    <article className="roadmap-day" key={day.day}>
                      <span className="roadmap-day-number">
                        Day <strong>{day.day}</strong>
                      </span>
                      <div className="roadmap-day-content">
                        <h2>{day.focus}</h2>
                        <ul>
                          {(day.tasks ?? []).map((task) => (
                            <li key={task}>{task}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState message="There is no preparation plan available yet." />
              )}
            </>
          ) : (
            <>
              <header className="interview-content-header">
                <span className="interview-eyebrow">
                  {activeSection === "technical"
                    ? "Show what you know"
                    : "Tell your story"}
                </span>
                <h1>
                  {activeSection === "technical"
                    ? "Technical questions"
                    : "Behavioral questions"}
                </h1>
                <p>
                  Review each question, what it evaluates, and a sample answer.
                </p>
              </header>
              {questions?.length > 0 ? (
                <div className="question-list">
                  {questions.map((item, index) => (
                    <article
                      className="question-card"
                      key={`${index}-${item.question}`}
                    >
                      <div className="question-heading">
                        <span className="question-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h2>{item.question}</h2>
                      </div>
                      {item.intention && (
                        <div className="question-intention">
                          <span>What they're assessing</span>
                          <p>{item.intention}</p>
                        </div>
                      )}
                      {item.answer && (
                        <div className="question-answer">
                          <span>Sample answer</span>
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState message="Interview results are not available. Open this page with an interview result to see your questions." />
              )}
            </>
          )}
        </section>

        <aside
          className="skill-gaps-panel"
          aria-labelledby="skill-gaps-heading"
        >
          <div className="skill-gaps-header">
            <div>
              <span className="interview-eyebrow">Areas to improve</span>
              <h2 id="skill-gaps-heading">Skill gaps</h2>
            </div>
            <span className="skill-gaps-total">{skillGaps.length}</span>
          </div>

          {skillGaps.length > 0 ? (
            <ul className="skill-gap-list">
              {skillGaps.map((gap) => (
                <li className="skill-gap-card" key={gap.skill}>
                  <div className="skill-gap-heading">
                    <h3>{gap.skill}</h3>
                    {gap.severity?.level && (
                      <span
                        className={`severity-badge severity-${gap.severity.level.toLowerCase()}`}
                      >
                        {gap.severity.level}
                      </span>
                    )}
                  </div>
                  {gap.severity?.description && (
                    <p>{gap.severity.description}</p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="skill-gaps-empty">
              Skill gap insights will appear here with your interview results.
            </p>
          )}

          {interview?._id && (
            <section
              className="resume-pdf-panel"
              aria-labelledby="resume-pdf-heading"
            >
              <div className="resume-pdf-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M7 3.75h7l4 4v12.5H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z" />
                  <path d="M14 3.75v4h4M8 13h8M8 16h6" />
                </svg>
              </div>
              <span className="interview-eyebrow">Made for this role</span>
              <h3 id="resume-pdf-heading">Your tailored resume</h3>
              <p>
                Get a PDF shaped around this job description and your profile.
              </p>
              <button
                className="resume-pdf-button"
                type="button"
                onClick={handleGenerateResumePdf}
                disabled={isGeneratingPdf}
              >
                {isGeneratingPdf ? (
                  <span className="resume-pdf-spinner" aria-hidden="true" />
                ) : (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 2.5v9m0 0 3.5-3.5M10 11.5 6.5 8M4 13v3.5h12V13" />
                  </svg>
                )}
                {isGeneratingPdf
                  ? "Creating your PDF..."
                  : "Generate resume PDF"}
              </button>
              <p className="resume-pdf-status" aria-live="polite">
                {pdfStatus ||
                  (isGeneratingPdf
                    ? "This can take a little while. Keep this page open."
                    : "")}
              </p>
            </section>
          )}
        </aside>
      </section>
    </main>
  );
};

const EmptyState = ({ message }) => (
  <div className="interview-empty-state">
    <span className="empty-state-icon" aria-hidden="true" />
    <p>{message}</p>
  </div>
);

export default Interview;
