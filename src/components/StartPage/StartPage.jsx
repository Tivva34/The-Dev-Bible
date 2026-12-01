import { useTranslation } from "../../i18n/index.js";
import BrandLogo from "../BrandLogo/BrandLogo";
import "./StartPage.css";

const layoutDescriptionKeys = {
  frontend: "layoutDescFrontend",
  fullstack: "layoutDescFullstack",
  training: "layoutDescTraining",
  liveLab: "layoutDescLiveLab",
};

const categoryTranslationKeys = {
  "Common Interview Questions": "catCommonQuestions",
  "Background & Project Presentation": "catBackgroundProjects",
  "Live Coding Challenges": "catLiveCoding",
  "Fullstack Interview Questions": "catFullstackQuestions",
  "Fullstack Live Coding": "catFullstackLiveCoding",
  "Architecture & System Design": "catProjectsArchitecture",
  "Practice Mode": "catTrainingMode",
  "Code Fundamentals": "catCodeFundamentals",
  "Random Exercise": "catRandomExercise",
  "Live Tab Exercises": "catLiveTabExercises",
};

export default function StartPage({
  layoutOptions,
  onSelectTrack,
  isStudied = () => false,
}) {
  const { t, isPracticeMode } = useTranslation();
  const entries = Object.entries(layoutOptions);
  const totalItems = entries.reduce(
    (sum, [, layout]) =>
      sum +
      layout.sections.reduce((sectionSum, s) => sectionSum + s.items.length, 0),
    0,
  );
  const uniqueItemIds = new Set(
    entries.flatMap(([, layout]) =>
      layout.sections.flatMap((section) =>
        section.items.map((item) => item.id).filter(Boolean),
      ),
    ),
  );
  const completedUniqueCount = [...uniqueItemIds].filter((id) =>
    isStudied(id),
  ).length;

  return (
    <section className="start-page" aria-labelledby="start-page-heading">
      <header className="start-hero">
        <div className="start-hero-title-row">
          <BrandLogo size={52} className="start-hero-logo" />
          <div className="start-hero-heading-group">
            <p className="start-eyebrow">
              {t("homeEyebrow", "Open Source Technical Handbook")}
            </p>
            <h1 id="start-page-heading">The Dev Bible</h1>
          </div>
        </div>
        <p className="start-subtitle">
          {isPracticeMode
            ? t(
                "homeSubtitlePractice",
                "Clear textbook-style guides, worked code examples, concept explanations, and hands-on coding drills for learning programming.",
              )
            : t(
                "homeSubtitle",
                "Structured preparation for technical interviews, incremental live coding challenges, architecture discussions, and hands-on coding drills.",
              )}
        </p>

        <dl className="start-metrics">
          <div className="start-metric">
            <dt>{t("tracksLabel", "Tracks")}</dt>
            <dd>{entries.length}</dd>
          </div>
          <div className="start-metric">
            <dt>{t("exercisesLabel", "Modules & drills")}</dt>
            <dd>{totalItems}</dd>
          </div>
          <div
            className={
              completedUniqueCount > 0
                ? "start-metric start-metric-progress is-active"
                : "start-metric start-metric-progress"
            }
          >
            <dt>{t("progressLabel", "Progress")}</dt>
            <dd>
              {completedUniqueCount} / {uniqueItemIds.size}
            </dd>
          </div>
          <div className="start-metric start-metric-stack">
            <dt>Stack</dt>
            <dd>React · JavaScript · Vue · Angular · API</dd>
          </div>
        </dl>
      </header>

      <div className="start-section-header">
        <h2>{t("homeSelectTrack", "Choose a track")}</h2>
        <p>
          {t(
            "homeSelectTrackDesc",
            "Pick a focus area below or jump straight into a specific section.",
          )}
        </p>
      </div>

      <div className="start-track-grid">
        {entries.map(([layoutId, layout], idx) => {
          const trackItemCount = layout.sections.reduce(
            (sum, section) => sum + section.items.length,
            0,
          );
          const trackStudiedCount = layout.sections.reduce(
            (sum, section) =>
              sum +
              section.items.filter((item) => isStudied(item.id)).length,
            0,
          );
          const descKey = layoutDescriptionKeys[layoutId];
          const description = descKey
            ? t(descKey, layout.description)
            : layout.description;

          return (
            <article className="track-card" key={layoutId}>
              <div className="track-card-top">
                <span className="track-index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="track-card-meta">
                  {trackStudiedCount > 0 ? (
                    <span className="track-progress">
                      {trackStudiedCount} / {trackItemCount}{" "}
                      {t("studied", "Studied")}
                    </span>
                  ) : (
                    <span className="track-count">
                      {trackItemCount} {t("itemsCount", "items")}
                    </span>
                  )}
                </div>
              </div>

              <div className="track-card-body">
                <h3>{t(layoutId, layout.label)}</h3>
                <p>{description}</p>
              </div>

              <div className="track-sections-list">
                {layout.sections.map((section) => {
                  const catKey = categoryTranslationKeys[section.category];
                  const catLabel = catKey
                    ? t(catKey, section.category)
                    : section.category;

                  return (
                    <button
                      key={section.category}
                      type="button"
                      className="track-section-pill"
                      onClick={() => onSelectTrack(layoutId, section.category)}
                    >
                      <span>{catLabel}</span>
                      <span className="track-section-pill-count">
                        {section.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="track-card-footer">
                <button
                  type="button"
                  className="track-open-button"
                  onClick={() => onSelectTrack(layoutId, "all")}
                >
                  {t("openTrack", "Open track")}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
