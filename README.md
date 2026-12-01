# The Dev Bible

> An interactive developer handbook for learning programming concepts, practicing hands-on code, and preparing for technical interviews.

Live site: [tivva34.github.io/The-Dev-Bible](https://tivva34.github.io/The-Dev-Bible/)

The Dev Bible bridges the gap between understanding core concepts, writing interactive code, and clearly communicating architectural reasoning in technical developer interviews.

---

## 1. Project Overview

The Dev Bible combines curated conceptual guides, hands-on coding exercises with a live in-browser preview, and step-by-step interview simulations in one single-page application.

From the start page, learners can choose a focus track (**Frontend**, **Fullstack / Backend**, **Practice**, or **Live Lab**), jump directly to specific sections, and track their progress locally in the browser.

The platform supports two global content perspectives and two languages:
- **Interview Mode vs. Practice Mode**: Toggle between a candidate interview perspective (how to reason aloud in a live coding interview) and a textbook study perspective (objective explanations of how concepts and code work).
- **Bilingual Support**: Full **English** (default) and **Swedish** support across UI labels, questions, follow-ups, explanations, and code comments.

---

## 2. Purpose and Philosophy

Technical interviews and production engineering require more than memorizing syntax:
- **Conceptual Clarity**: Knowing *why* a pattern, hook, or data structure is chosen.
- **Implementation Skill**: Writing clean, modular code that handles edge cases, loading states, and user interactions.
- **Technical Communication**: Articulating engineering trade-offs, performance considerations, and follow-up improvements clearly.

The Dev Bible supports all three without requiring external servers, databases, or accounts.

---

## 3. Tracks and Learning Modes

### Start Page and Track Navigation
- **Frontend**: Technical interview Q&As, background and project templates, and incremental live coding challenges across React, Vanilla JavaScript, Vue, and Angular.
- **Fullstack / Backend**: APIs, authentication, CRUD flows, server validation, caching, database indexing, security, and fullstack architecture questions.
- **Practice**: Targeted coding drills with hints and solution checks, plus 12 Code Fundamentals reference modules (loops, array methods, closures, event loop, immutability, TypeScript, Big-O / Map & Set, React hooks, and fetch).
- **Live Lab**: Interactive in-browser sandbox exercises for logic and styling with an isolated live iframe preview.

### Interview Mode vs. Practice Mode
- **Interview Mode**: Models how an engineer talks through requirements, design choices, and follow-up questions during a technical interview.
- **Practice Mode**: Reframes explanations, Q&A decks, follow-ups, and code comments into a structured textbook style focused on how each concept works.

---

## 4. Key Features

- **Comprehensive Curriculum**: 70+ incremental live coding challenges, 65 interview and architecture Q&As with follow-ups, 31 targeted syntax/logic drills, 12 Code Fundamentals guides, and interactive Live Lab exercises.
- **Interview / Practice Perspective Switch**: Switch modes globally from the top bar (persisted in `localStorage`).
- **Bilingual Interface (EN / SV)**: Switch seamlessly between English and Swedish across all content and code comments.
- **Local Study Progress Tracking**: Mark exercises, fundamentals, and question decks as studied with per-track and overall progress saved in `localStorage`.
- **Custom Portfolio Projects & Tech Filtering**: Add and organize your own projects locally under GitHub Project Archetypes and filter projects by technology stack.
- **Isolated Iframe Sandbox**: Code executes safely inside a client-side sandboxed iframe (`sandbox="allow-scripts"`).
- **Responsive Design**: Built for desktop, tablet, and mobile viewports with clean keyboard focus states and reduced-motion support.
- **Zero Backend Required**: Runs 100% client-side with instant startup and automatic GitHub Pages deployment.

---

## 5. Technology Stack

- **UI Library**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Language**: JavaScript (ES6+)
- **Styling**: Modern Vanilla CSS (CSS Grid, Flexbox, CSS custom properties)
- **Linting**: ESLint 9 (Flat configuration)
- **CI/CD**: GitHub Actions + GitHub Pages

---

## 6. Installation and Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) (version 20 or higher recommended)
- [npm](https://www.npmjs.com/) (bundled with Node.js)

### Clone and Install
```bash
git clone https://github.com/Tivva34/The-Dev-Bible.git
cd The-Dev-Bible
npm install
```

### Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173` to explore the application locally.

---

## 7. Build and Production Preview

Run linting:
```bash
npm run lint
```

Create an optimized production build:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## 8. Project Structure

```text
The-Dev-Bible/
├── .github/workflows/deploy.yml # CI/CD build, lint, and GitHub Pages deployment
├── index.html                   # HTML entry point and fonts
├── package.json                 # Project dependencies and npm scripts
├── vite.config.js               # Vite build configuration (local + GitHub Pages base)
├── eslint.config.js             # Flat ESLint configuration
├── public/
│   └── favicon.svg              # Custom SVG brand mark
└── src/
    ├── main.jsx                 # React root mount
    ├── App.jsx                  # Top-level routing, navigation bar, and view switcher
    ├── App.css / index.css      # Design tokens, typography, and layout styling
    ├── hooks/
    │   └── useStudyProgress.js  # Local study progress tracking via localStorage
    ├── components/
    │   ├── BrandLogo/           # Reusable SVG logo mark
    │   ├── CodeBlock/           # Color-coded code sections with per-block comment toggles
    │   ├── ExampleCard/         # Step-by-step live coding walkthrough (Interview / Practice)
    │   ├── ExampleList/         # Track view with section tabs, search, and framework filters
    │   ├── FundamentalCard/     # Code fundamentals reference cards
    │   ├── Hero/                # Legacy banner component
    │   ├── IntroSplash/         # Launch intro animation with reduced-motion support
    │   ├── LanguageToggle/      # Bilingual English/Swedish switch
    │   ├── LiveLabCard/         # Interactive coding sandbox with live iframe preview
    │   ├── ModeToggle/          # Global Interview / Practice perspective toggle
    │   ├── QuestionCard/        # Expandable Q&A cards, custom projects, and tech filtering
    │   ├── StartPage/           # Home hub with track cards and direct section links
    │   └── TrainingCard/        # Coding drills with progressive hints and solution check
    ├── data/
    │   ├── examples.js          # Track and section layout definitions
    │   ├── i18n/
    │   │   └── practiceVoice.js # Perspective adapter for Practice Mode text and comments
    │   ├── interview/           # Technical and architectural Q&A decks (EN & SV)
    │   │   ├── fullstackQuestions.js
    │   │   ├── interviewQuestions.js
    │   │   ├── questions.en.js / questions.sv.js
    │   │   ├── practiceQuestions.en.js / practiceQuestions.sv.js
    │   │   └── questionFollowUps.en.js / questionFollowUps.sv.js
    │   ├── practice/            # Fundamentals, LiveLab sandboxes, and training exercises
    │   │   ├── fundamentals.js (fundamentals.en.js / fundamentals.sv.js)
    │   │   ├── liveLabChallenges.js (liveLabChallenges.en.js / liveLabChallenges.sv.js)
    │   │   └── trainingChallenges.js (trainingChallenges.en.js / trainingChallenges.sv.js)
    │   └── challenges/          # Challenge catalog by category and framework
    │       ├── angular/         # Angular component and state challenges (e.g. angularComponents.js, angularAdvanced.js)
    │       ├── fullstack/       # Backend and API endpoint challenges (e.g. endpoints.js)
    │       ├── javascript/      # JS algorithms, utility functions, and DOM (e.g. algorithms.js, domInteractions.js)
    │       ├── react/           # React components, hooks, widgets, and state (e.g. components.js, hooksAndState.js)
    │       ├── vue/             # Vue composition and component challenges (e.g. vueComponents.js, vueAdvanced.js)
    │       ├── helpers/         # Builders and challenge helpers (e.g. snippetChallengeBuilder.js)
    │       └── i18n/            # Translations, comments, and follow-up dictionaries (e.g. challengeTranslations.js)
    └── i18n/                    # Localization context, mode state, and UI dictionaries
```

---

## 9. Current Limitations

The Dev Bible is under active development. Current known limitations include:
- **Sandbox Transpilation**: The live preview iframe executes native HTML, CSS, and Vanilla JavaScript directly. Exercises utilizing React JSX, Vue templates, or Angular decorators in the sandbox currently display starter/solution code but require future client-side transpilation for dynamic live execution inside the preview.
- **Validation Engine**: Automated code checking in training mode uses normalized string comparison against reference solutions; alternative valid syntax variations may be flagged as differing from the solution.

---

## 10. Future Development

Planned enhancements include:
- In-browser code editing improvements (tab indentation, line numbers, syntax highlighting).
- Client-side JSX/React compilation via in-browser tooling (e.g. Babel Standalone/Sucrase) inside the live sandbox.
- Automated assertion-based test runner for practice exercises.
- Export and import of study progress and custom portfolio projects as JSON.

---

## 11. Contributing

Contributions to The Dev Bible are welcome! You can contribute by:
- Adding new practical coding challenges or fundamentals modules.
- Refining technical interview explanations and Practice Mode study guides.
- Improving accessibility (a11y) and responsive design across viewports.
- Reporting bugs or suggesting UX improvements.

Please submit issues or pull requests via GitHub.

---

## 12. License

**The Dev Bible** is dual-licensed:

- **Application Software**: Licensed under the [MIT License](LICENSE-MIT). This covers the React application components, UI logic, styling, state management, internationalization infrastructure, and build configuration.
- **Educational Content**: Licensed under the [Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0)](LICENSE-CC-BY-NC-4.0). This covers all interview questions, guided answers, explanations, challenges, hints, solutions, and educational curriculum assets.
- **Commercial Code Snippet Permission**: The copyright holder explicitly permits users to copy, modify, and reuse individual educational code snippets and technical examples in their own projects, including commercial applications. This additional permission does not extend to the surrounding educational texts, questions, explanations, or complete challenge collections.

For full details on file boundaries and license scopes, see [LICENSE.md](LICENSE.md).
