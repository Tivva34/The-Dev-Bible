import { useTranslation } from "../../i18n/index.js";
import "./ModeToggle.css";

export default function ModeToggle() {
  const { mode, setMode, t } = useTranslation();

  return (
    <div
      className="mode-toggle"
      role="group"
      aria-label={t("modeLabel", "Perspective mode")}
    >
      <button
        type="button"
        className={
          mode === "interview" ? "mode-toggle-btn is-active" : "mode-toggle-btn"
        }
        aria-pressed={mode === "interview"}
        title={t(
          "modeInterviewHint",
          "Interview perspective: speak as a candidate",
        )}
        onClick={() => setMode("interview")}
      >
        {t("modeInterview", "Interview")}
      </button>
      <button
        type="button"
        className={
          mode === "practice" ? "mode-toggle-btn is-active" : "mode-toggle-btn"
        }
        aria-pressed={mode === "practice"}
        title={t("modePracticeHint", "Textbook perspective: how concepts work")}
        onClick={() => setMode("practice")}
      >
        {t("modePractice", "Practice")}
      </button>
    </div>
  );
}
