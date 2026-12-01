import { useCallback, useState } from "react";
import "./App.css";
import { exampleLayouts } from "./data/examples";
import { useTranslation } from "./i18n/index.js";
import { useStudyProgress } from "./hooks/useStudyProgress";
import IntroSplash from "./components/IntroSplash/IntroSplash";
import StartPage from "./components/StartPage/StartPage";
import ExampleList from "./components/ExampleList/ExampleList";
import ExampleCard from "./components/ExampleCard/ExampleCard";
import FundamentalCard from "./components/FundamentalCard/FundamentalCard";
import LiveLabCard from "./components/LiveLabCard/LiveLabCard";
import QuestionCard from "./components/QuestionCard/QuestionCard";
import TrainingCard from "./components/TrainingCard/TrainingCard";
import LanguageToggle from "./components/LanguageToggle/LanguageToggle";
import ModeToggle from "./components/ModeToggle/ModeToggle";
import BrandLogo from "./components/BrandLogo/BrandLogo";

export default function App() {
  const { t } = useTranslation();
  const { studiedIds, isStudied, toggleStudied, studiedCount } =
    useStudyProgress();
  const [showIntro, setShowIntro] = useState(true);
  const [activeView, setActiveView] = useState("home");
  const [selectedExample, setSelectedExample] = useState(null);
  const [activeLayout, setActiveLayout] = useState("frontend");
  const [activeSection, setActiveSection] = useState("all");
  const [activeLiveCodingFilter, setActiveLiveCodingFilter] = useState("all");
  const [activeFramework, setActiveFramework] = useState("react");
  const currentLayout = exampleLayouts[activeLayout];

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  function goHome() {
    setSelectedExample(null);
    setActiveView("home");
  }

  function handleSelectTrack(layoutId, sectionCategory = "all") {
    setSelectedExample(null);
    setActiveLayout(layoutId);
    setActiveSection(sectionCategory);
    setActiveLiveCodingFilter("all");
    setActiveView("track");
  }

  function handleLayoutChange(layoutId) {
    setActiveLayout(layoutId);
    setActiveSection("all");
    setActiveLiveCodingFilter("all");
    setSelectedExample(null);
    setActiveView("track");
  }

  return (
    <div className="app-shell">
      {showIntro && <IntroSplash onComplete={handleIntroComplete} />}
      <header className="app-top-bar">
        <div className="app-top-bar-inner">
          <button
            type="button"
            className="app-brand"
            onClick={goHome}
            aria-label="The Dev Bible - Start"
          >
            <BrandLogo size={28} className="app-brand-logo" />
            <span className="app-top-title">The Dev Bible</span>
          </button>

          <nav
            className="app-top-nav"
            aria-label={t("chooseTrack", "Select interview track")}
          >
            <button
              type="button"
              className={
                activeView === "home" && !selectedExample
                  ? "app-nav-link is-active"
                  : "app-nav-link"
              }
              onClick={goHome}
            >
              {t("home", "Start")}
            </button>
            {Object.entries(exampleLayouts).map(([layoutId, layout]) => (
              <button
                key={layoutId}
                type="button"
                className={
                  activeView === "track" && activeLayout === layoutId
                    ? "app-nav-link is-active"
                    : "app-nav-link"
                }
                onClick={() => handleLayoutChange(layoutId)}
              >
                {t(layoutId, layout.label)}
              </button>
            ))}
          </nav>

          <div className="app-top-bar-actions">
            <ModeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="app">
        {selectedExample ? (
          selectedExample.type === "training" ? (
            <TrainingCard
              item={selectedExample}
              onBack={() => setSelectedExample(null)}
              isStudied={isStudied(selectedExample.id)}
              onToggleStudied={() => toggleStudied(selectedExample.id)}
            />
          ) : selectedExample.type === "fundamental" ? (
            <FundamentalCard
              item={selectedExample}
              onBack={() => setSelectedExample(null)}
              isStudied={isStudied(selectedExample.id)}
              onToggleStudied={() => toggleStudied(selectedExample.id)}
            />
          ) : selectedExample.type === "live-lab" ? (
            <LiveLabCard
              item={selectedExample}
              onBack={() => setSelectedExample(null)}
              isStudied={isStudied(selectedExample.id)}
              onToggleStudied={() => toggleStudied(selectedExample.id)}
            />
          ) : selectedExample.type === "questions" ? (
            <QuestionCard
              item={selectedExample}
              onBack={() => setSelectedExample(null)}
              isStudied={isStudied(selectedExample.id)}
              onToggleStudied={() => toggleStudied(selectedExample.id)}
            />
          ) : (
            <ExampleCard
              example={selectedExample}
              onBack={() => setSelectedExample(null)}
              isStudied={isStudied(selectedExample.id)}
              onToggleStudied={() => toggleStudied(selectedExample.id)}
            />
          )
        ) : activeView === "home" ? (
          <StartPage
            layoutOptions={exampleLayouts}
            onSelectTrack={handleSelectTrack}
            isStudied={isStudied}
            studiedCount={studiedCount}
            studiedIds={studiedIds}
          />
        ) : (
          <ExampleList
            key={activeLayout}
            activeLayout={activeLayout}
            activeSection={activeSection}
            activeFilter={activeLiveCodingFilter}
            activeFramework={activeFramework}
            layoutOptions={exampleLayouts}
            sections={currentLayout.sections}
            onBackHome={goHome}
            onSectionChange={setActiveSection}
            onFilterChange={setActiveLiveCodingFilter}
            onFrameworkChange={setActiveFramework}
            onLayoutChange={handleLayoutChange}
            onSelect={setSelectedExample}
            isStudied={isStudied}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="app-footer-inner">
          <p className="app-footer-note">
            {t(
              "footerPrivacyNote",
              "No tracking, no backend. Study progress and custom projects stay locally in your browser (localStorage). Hosted on GitHub Pages.",
            )}
          </p>
          <div className="app-footer-meta">
            <a
              href="https://github.com/Tivva34/The-Dev-Bible"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <span>MIT / CC BY-NC 4.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
