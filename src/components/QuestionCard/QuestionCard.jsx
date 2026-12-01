import { useMemo, useState } from "react";
import { useTranslation } from "../../i18n/index.js";
import {
  challengeTitleKeys,
  difficultyKeys,
} from "../../i18n/translations/challengeTitles.js";
import {
  followUpTemplatesSv,
  portfolioBackgroundFollowUpsSv,
} from "../../data/interview/questionFollowUps.sv.js";
import {
  followUpTemplatesEn,
  portfolioBackgroundFollowUpsEn,
} from "../../data/interview/questionFollowUps.en.js";
import { getLocalizedInterviewQuestions } from "../../data/interview/interviewQuestions.js";
import { getLocalizedFullstackQuestions } from "../../data/interview/fullstackQuestions.js";
import {
  toPracticeCodeComment,
  toPracticeFollowUp,
} from "../../data/i18n/practiceVoice.js";
import "./QuestionCard.css";

const filterOrder = [
  "React",
  "State",
  "API",
  "Form",
  "CSS",
  "Test",
  "A11y",
  "Debug",
  "Performance",
  "Backend",
  "Project",
  "Personal",
  "General",
];

const filterTranslations = {
  Allt: "all",
  All: "all",
  React: "React",
  State: "state",
  API: "api",
  Form: "form",
  CSS: "styling",
  Test: "test",
  A11y: "a11y",
  Debug: "debug",
  Prestanda: "performance",
  Performance: "performance",
  Backend: "backend",
  Projekt: "project",
  Project: "project",
  Personligt: "personal",
  Personal: "personal",
  Allmänt: "general",
  General: "general",
};

function getQuestionTags(entry, language = "en") {
  const text = `${entry.question} ${entry.answer}`.toLowerCase();
  const tags = [];
  const isSv = language === "sv";

  if (text.includes("react") || text.includes("komponent") || text.includes("component")) {
    tags.push("React");
  }
  if (
    text.includes("state") ||
    text.includes("usestate") ||
    text.includes("props")
  ) {
    tags.push("State");
  }
  if (
    text.includes("api") ||
    text.includes("fetch") ||
    text.includes("backend") ||
    text.includes("server")
  ) {
    tags.push("API");
  }
  if (
    text.includes("input") ||
    text.includes("form") ||
    text.includes("valider") ||
    text.includes("validat")
  ) {
    tags.push("Form");
  }
  if (
    text.includes("css") ||
    text.includes("layout") ||
    text.includes("responsiv") ||
    text.includes("styling")
  ) {
    tags.push("CSS");
  }
  if (text.includes("test")) tags.push("Test");
  if (
    text.includes("accessibility") ||
    text.includes("tillgänglighet") ||
    text.includes("keyboard") ||
    text.includes("semantisk") ||
    text.includes("semantic")
  ) {
    tags.push("A11y");
  }
  if (text.includes("debug") || text.includes("bug")) tags.push("Debug");
  if (
    text.includes("prestanda") ||
    text.includes("performance") ||
    text.includes("memo") ||
    text.includes("virtualiz") ||
    text.includes("virtualiser")
  ) {
    tags.push(isSv ? "Prestanda" : "Performance");
  }
  if (
    text.includes("databas") ||
    text.includes("database") ||
    text.includes("auth") ||
    text.includes("endpoint") ||
    text.includes("statuskod") ||
    text.includes("status code")
  ) {
    tags.push("Backend");
  }
  if (
    text.includes("projekt") ||
    text.includes("project") ||
    text.includes("portfolio") ||
    text.includes("github") ||
    text.includes("repo")
  ) {
    tags.push(isSv ? "Projekt" : "Project");
  }
  if (
    text.includes("bakgrund") ||
    text.includes("background") ||
    text.includes("utbildning") ||
    text.includes("education") ||
    text.includes("roll") ||
    text.includes("role") ||
    text.includes("driver") ||
    text.includes("motivat")
  ) {
    tags.push(isSv ? "Personligt" : "Personal");
  }

  const defaultTag = isSv ? "Allmänt" : "General";
  return tags.length > 0 ? tags : [defaultTag];
}

function getFollowUps(entry, item, language = "en") {
  const followUps = entry.followUps || [];

  if (
    ["before-live-coding", "after-live-coding", "portfolio-projects"].includes(
      item.id,
    )
  ) {
    return followUps.slice(0, 4);
  }

  if (followUps.length >= 2) {
    return followUps.slice(0, 4);
  }

  const isSv = language === "sv";
  const portfolioBackgroundMap = isSv
    ? portfolioBackgroundFollowUpsSv
    : portfolioBackgroundFollowUpsEn;
  const followUpTemplates = isSv ? followUpTemplatesSv : followUpTemplatesEn;

  if (item.id === "portfolio-background") {
    const defaultFallback = isSv
      ? [
          {
            question: "Kan du ge ett konkret exempel?",
            answer:
              "Jag skulle koppla svaret till ett konkret projekt, en tidigare arbetssituation eller något jag byggt själv.",
          },
        ]
      : [
          {
            question: "Can you provide a concrete example?",
            answer:
              "I would connect the response to a concrete project, a prior working situation, or a practical application I built myself.",
          },
        ];

    return [
      ...followUps,
      ...(portfolioBackgroundMap[entry.question] ||
        portfolioBackgroundMap[entry.originalQuestion] ||
        defaultFallback),
    ].slice(0, 4);
  }

  const generatedFollowUps = entry.tags.flatMap(
    (tag) => followUpTemplates[tag] || [],
  );
  const uniqueFollowUps = [...followUps, ...generatedFollowUps].filter(
    (followUp, index, allFollowUps) =>
      allFollowUps.findIndex((item) => item.question === followUp.question) ===
      index,
  );

  return uniqueFollowUps.slice(0, 4);
}

const CUSTOM_PROJECTS_STORAGE_KEY = "dev-bible-custom-projects";

function loadCustomProjects() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(CUSTOM_PROJECTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomProjects(projects) {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(
        CUSTOM_PROJECTS_STORAGE_KEY,
        JSON.stringify(projects),
      );
    }
  } catch {
    // Ignore storage errors
  }
}

export default function QuestionCard({
  item,
  onBack,
  isStudied = false,
  onToggleStudied,
}) {
  const { language, mode, isPracticeMode, t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState({
    itemId: null,
    projectId: null,
  });
  const [customProjects, setCustomProjects] = useState(loadCustomProjects);
  const [projectTechFilter, setProjectTechFilter] = useState("all");
  const [showAddProjectForm, setShowAddProjectForm] = useState(false);
  const [projectDraft, setProjectDraft] = useState({
    name: "",
    type: "",
    technologies: "",
    about: "",
    interviewAngle: "",
  });
  const [questionFilter, setQuestionFilter] = useState("all");
  const [openQuestionIndex, setOpenQuestionIndex] = useState(null);

  // Retrieve fully localized dataset matching active language and mode
  const localizedItem = useMemo(() => {
    const iq = getLocalizedInterviewQuestions(language, mode);
    const fq = getLocalizedFullstackQuestions(language, mode);

    const match =
      Object.values(iq).find((set) => set.id === item.id) ||
      Object.values(fq).find((set) => set.id === item.id);

    return match || item;
  }, [item, language, mode]);

  const allProjects = useMemo(() => {
    if (!localizedItem.projects) return null;
    return [...customProjects, ...localizedItem.projects];
  }, [localizedItem.projects, customProjects]);

  const availableProjectTechs = useMemo(() => {
    if (!allProjects) return [];
    const techSet = new Set();
    for (const project of allProjects) {
      for (const tech of project.technologies || []) {
        const cleaned = tech.trim();
        if (cleaned) techSet.add(cleaned);
      }
    }
    return ["all", ...Array.from(techSet)];
  }, [allProjects]);

  const activeProjectTechFilter = availableProjectTechs.includes(
    projectTechFilter,
  )
    ? projectTechFilter
    : "all";

  const visibleProjects = useMemo(() => {
    if (!allProjects) return [];
    if (activeProjectTechFilter === "all") return allProjects;
    return allProjects.filter((project) =>
      (project.technologies || []).some(
        (tech) => tech.trim() === activeProjectTechFilter,
      ),
    );
  }, [allProjects, activeProjectTechFilter]);

  const selectedProjectId =
    selectedProject.itemId === localizedItem.id
      ? selectedProject.projectId
      : null;
  const activeProject = allProjects?.find(
    (project) => project.id === selectedProjectId,
  );

  function handleAddProjectSubmit(event) {
    event.preventDefault();
    const name = projectDraft.name.trim();
    if (!name) return;

    const technologies = projectDraft.technologies
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean);

    const newProject = {
      id: `custom-${Date.now()}`,
      isCustom: true,
      name,
      type: projectDraft.type.trim() || t("customProjectBadge", "My project"),
      technologies: technologies.length > 0 ? technologies : ["JavaScript"],
      about: projectDraft.about.trim() || name,
      interviewAngle: projectDraft.interviewAngle.trim() || projectDraft.about.trim() || name,
    };

    const updated = [newProject, ...customProjects];
    setCustomProjects(updated);
    saveCustomProjects(updated);
    setSelectedProject({ itemId: localizedItem.id, projectId: newProject.id });
    setProjectTechFilter("all");
    setShowAddProjectForm(false);
    setProjectDraft({
      name: "",
      type: "",
      technologies: "",
      about: "",
      interviewAngle: "",
    });
  }

  function handleDeleteCustomProject(projectId) {
    const updated = customProjects.filter((project) => project.id !== projectId);
    setCustomProjects(updated);
    saveCustomProjects(updated);
    if (selectedProjectId === projectId) {
      setSelectedProject({ itemId: localizedItem.id, projectId: null });
    }
  }

  const questionsWithTags = useMemo(
    () =>
      localizedItem.questions.map((entry, index) => ({
        ...entry,
        index,
        tags: getQuestionTags(entry, language),
      })),
    [localizedItem.questions, language],
  );

  const availableFilters = useMemo(() => {
    const tags = new Set(questionsWithTags.flatMap((entry) => entry.tags));
    const isSv = language === "sv";
    const generalTag = isSv ? "Allmänt" : "General";

    return [
      "all",
      ...filterOrder.filter((filter) => tags.has(filter)),
      ...[...tags].filter(
        (filter) => filter !== generalTag && !filterOrder.includes(filter),
      ),
      ...(tags.has(generalTag) ? [generalTag] : []),
    ];
  }, [questionsWithTags, language]);

  const activeQuestionFilter = availableFilters.includes(questionFilter)
    ? questionFilter
    : "all";

  const visibleQuestions =
    activeQuestionFilter === "all"
      ? questionsWithTags
      : questionsWithTags.filter((entry) =>
          entry.tags.includes(activeQuestionFilter),
        );

  function toggleQuestion(index) {
    setOpenQuestionIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  }

  return (
    <article className="question-detail">
      <header className="detail-header">
        <button className="back-button" onClick={onBack}>
          {t("back", "Back")}
        </button>

        <div>
          <p className="eyebrow">
            {difficultyKeys[localizedItem.difficulty]
              ? t(difficultyKeys[localizedItem.difficulty], localizedItem.difficulty)
              : localizedItem.difficulty}
          </p>
          <h1>
            {challengeTitleKeys[localizedItem.id]
              ? t(challengeTitleKeys[localizedItem.id], localizedItem.title)
              : localizedItem.title}
          </h1>
        </div>

        <div className="detail-header-actions">
          {onToggleStudied && (
            <button
              className={
                isStudied
                  ? "study-toggle-button is-studied"
                  : "study-toggle-button"
              }
              onClick={onToggleStudied}
              aria-pressed={Boolean(isStudied)}
              type="button"
            >
              {isStudied
                ? t("studied", "Studied")
                : t("markStudied", "Mark as studied")}
            </button>
          )}
          <p className="time-pill">{localizedItem.estimatedTime}</p>
        </div>
      </header>

      {localizedItem.intro && (
        <section className="question-intro">
          <p>{localizedItem.intro}</p>
        </section>
      )}

      {allProjects ? (
        <section
          className="repo-projects-wrapper"
          aria-label={t("projectsFromGithub", "Projects from GitHub")}
        >
          <div className="project-controls-bar">
            <div
              className="project-tech-filter"
              aria-label={t("filterProjectsByTech", "Filter projects by technology")}
            >
              {availableProjectTechs.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  className={
                    activeProjectTechFilter === tech
                      ? "question-filter-button is-active"
                      : "question-filter-button"
                  }
                  onClick={() => setProjectTechFilter(tech)}
                >
                  {tech === "all" ? t("all", "All") : tech}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={
                showAddProjectForm
                  ? "project-add-toggle is-active"
                  : "project-add-toggle"
              }
              onClick={() => setShowAddProjectForm((current) => !current)}
            >
              {showAddProjectForm
                ? t("cancelAddProject", "Cancel")
                : t("addProject", "Add project")}
            </button>
          </div>

          {showAddProjectForm && (
            <form className="custom-project-form" onSubmit={handleAddProjectSubmit}>
              <div className="custom-project-form-grid">
                <label className="custom-project-field">
                  <span>{t("projectNameLabel", "Project name")}</span>
                  <input
                    type="text"
                    required
                    value={projectDraft.name}
                    onChange={(event) =>
                      setProjectDraft((prev) => ({
                        ...prev,
                        name: event.target.value,
                      }))
                    }
                    placeholder={t(
                      "projectNamePlaceholder",
                      "e.g. Task Tracker API",
                    )}
                  />
                </label>

                <label className="custom-project-field">
                  <span>{t("projectTypeLabel", "Project type")}</span>
                  <input
                    type="text"
                    value={projectDraft.type}
                    onChange={(event) =>
                      setProjectDraft((prev) => ({
                        ...prev,
                        type: event.target.value,
                      }))
                    }
                    placeholder={t(
                      "projectTypePlaceholder",
                      "e.g. Fullstack app",
                    )}
                  />
                </label>
              </div>

              <label className="custom-project-field">
                <span>{t("projectTechLabel", "Technologies (comma separated)")}</span>
                <input
                  type="text"
                  value={projectDraft.technologies}
                  onChange={(event) =>
                    setProjectDraft((prev) => ({
                      ...prev,
                      technologies: event.target.value,
                    }))
                  }
                  placeholder={t(
                    "projectTechPlaceholder",
                    "e.g. React, TypeScript, Node.js, PostgreSQL",
                  )}
                />
              </label>

              <label className="custom-project-field">
                <span>{t("projectAboutLabel", "What the project does")}</span>
                <textarea
                  rows={2}
                  value={projectDraft.about}
                  onChange={(event) =>
                    setProjectDraft((prev) => ({
                      ...prev,
                      about: event.target.value,
                    }))
                  }
                  placeholder={t(
                    "projectAboutPlaceholder",
                    "Short summary of the problem solved and core features...",
                  )}
                />
              </label>

              <label className="custom-project-field">
                <span>
                  {t(
                    "projectAngleLabel",
                    "Technical highlights / How to explain it",
                  )}
                </span>
                <textarea
                  rows={2}
                  value={projectDraft.interviewAngle}
                  onChange={(event) =>
                    setProjectDraft((prev) => ({
                      ...prev,
                      interviewAngle: event.target.value,
                    }))
                  }
                  placeholder={t(
                    "projectAnglePlaceholder",
                    "Key architectural decisions, trade-offs, and challenges...",
                  )}
                />
              </label>

              <div className="custom-project-form-actions">
                <button type="submit" className="custom-project-save">
                  {t("saveProject", "Save project")}
                </button>
              </div>
            </form>
          )}

          <div className="repo-projects">
            <div className="project-picker">
              {visibleProjects.length === 0 ? (
                <p className="project-empty">
                  {t(
                    "noMatchingProjects",
                    "No projects match the selected technology.",
                  )}
                </p>
              ) : (
                visibleProjects.map((project) => (
                  <button
                    className={
                      selectedProjectId === project.id
                        ? "project-tab is-active"
                        : "project-tab"
                    }
                    key={project.id}
                    onClick={() => {
                      setSelectedProject((currentProject) => ({
                        itemId: localizedItem.id,
                        projectId:
                          currentProject.itemId === localizedItem.id &&
                          currentProject.projectId === project.id
                            ? null
                            : project.id,
                      }));
                    }}
                    type="button"
                  >
                    {project.name}
                  </button>
                ))
              )}
            </div>

            <div className="project-detail">
              {activeProject ? (
                <>
                  <div className="project-detail-header">
                    <div>
                      <p className="eyebrow">
                        {activeProject.isCustom
                          ? t("customProjectBadge", "My project")
                          : t("project", "Project")}
                      </p>
                      <h2>{activeProject.name}</h2>
                    </div>
                    <div className="project-detail-meta">
                      <p className="project-type">{activeProject.type}</p>
                      {activeProject.isCustom && (
                        <button
                          type="button"
                          className="project-delete-button"
                          onClick={() =>
                            handleDeleteCustomProject(activeProject.id)
                          }
                        >
                          {t("deleteProject", "Delete")}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="tech-list">
                    {activeProject.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-copy">
                    <div>
                      <h3>{t("aboutProject", "About the project")}</h3>
                      <p>{activeProject.about}</p>
                    </div>
                    <div>
                      <h3>
                        {isPracticeMode
                          ? t("practiceHowItWorks", "How it works")
                          : t("inInterviewSay", "In an interview I can say")}
                      </h3>
                      <p>{activeProject.interviewAngle}</p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="project-empty">
                  {t(
                    "selectProjectPrompt",
                    "Select a project to view technologies and interview explanation.",
                  )}
                </p>
              )}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className="question-filter"
        aria-label={t("filterQuestions", "Filter questions")}
      >
        <div className="question-filter-buttons">
          {availableFilters.map((filter) => {
            const translationKey = filterTranslations[filter];
            const filterLabel = translationKey
              ? t(translationKey, filter)
              : filter;

            return (
              <button
                className={
                  activeQuestionFilter === filter
                    ? "question-filter-button is-active"
                    : "question-filter-button"
                }
                key={filter}
                onClick={() => {
                  setQuestionFilter(filter);
                  setOpenQuestionIndex(null);
                }}
                type="button"
              >
                {filterLabel}
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="question-list"
        aria-label={t("commonInterviewQuestions", "Common interview questions")}
      >
        {visibleQuestions.map((entry) => {
          const isOpen = openQuestionIndex === entry.index;
          const rawFollowUps =
            isPracticeMode && entry.followUps?.length > 0
              ? entry.followUps.slice(0, 4)
              : getFollowUps(entry, localizedItem, language);
          const followUps = isPracticeMode && !(entry.followUps?.length > 0)
            ? rawFollowUps.map((f) => toPracticeFollowUp(f, language))
            : rawFollowUps;
          const displayCode =
            entry.code && isPracticeMode
              ? toPracticeCodeComment(entry.code, language)
              : entry.code;

          return (
            <article
              className={isOpen ? "question-item is-open" : "question-item"}
              key={entry.index}
              onClick={() => toggleQuestion(entry.index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggleQuestion(entry.index);
                }
              }}
              role="button"
              tabIndex={0}
            >
              <div className="question-heading">
                <h2>{entry.question}</h2>
                <span>
                  {isOpen
                    ? t("close", "Close")
                    : isPracticeMode
                      ? t("practiceFollowUps", "Deep dive & concepts")
                      : t("followUps", "Follow-up questions")}
                </span>
              </div>
              <div className="question-tags">
                {entry.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p>{entry.answer}</p>

              {isOpen && (
                <div className="follow-up-answers">
                  {displayCode && (
                    <pre className="question-code-block">
                      <code>{displayCode}</code>
                    </pre>
                  )}

                  {followUps.map((followUp, fIndex) => (
                    <div className="follow-up-answer" key={fIndex}>
                      <strong>{followUp.question}</strong>
                      <p>{followUp.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </article>
  );
}
