export default {
  interviewQuestions: {
    beforeLiveCodingQuestions: {
      title: "React & Frontend Fundamentals",
      intro:
        "Core React and frontend engineering concepts covering component design, state management, effects, accessibility, TypeScript, and browser storage.",
      questions: [
        {
          question: "How a React component is structured",
          answer:
            "A well-structured React component starts from its data contract and rendering responsibility. Beginning with minimal static markup establishes the visual hierarchy cleanly; state and event handlers are introduced only when user interactivity requires them.",
          followUps: [
            {
              question: "How does incremental component construction work in practice?",
              answer:
                "For a product list, start with a static products array and render each item with map. Confirming the base layout first prevents premature state or complex logic from obscuring rendering bugs.",
            },
            {
              question: "When should a subcomponent be extracted?",
              answer:
                "Extract a subcomponent when a section takes on a dedicated responsibility, for example, separating a ProductCard once pricing, badges, and item actions make the parent list hard to scan.",
            },
            {
              question: "Why start component prototypes with static mock data?",
              answer:
                "Lightweight mock data decouples layout verification from data-fetching complexity. Once the component shape is stable, the data source can be swapped to props or an API response without rewriting the markup.",
            },
          ],
        },
        {
          question: "Planning component architecture before coding",
          answer:
            "Effective UI implementation begins by defining the data shape, core rendering flow, and exact scope before writing code. Confirming required fields and rendering a minimal slice first ensures the architecture matches the specification before layering on filtering or sorting.",
          followUps: [
            {
              question: "What does a minimal first slice look like?",
              answer:
                "Mapping a static products array directly into JSX validates the core display requirement with zero unnecessary state or indirection.",
            },
            {
              question: "Why avoid building all features upfront?",
              answer:
                "Building search, sorting, and cart state before verifying the base data flow makes it harder to isolate bugs and increases the risk of solving the wrong requirement.",
            },
            {
              question: "Which architectural details should be clarified early?",
              answer:
                "Clarify details that shape data flow and component boundaries: whether the dataset is static or asynchronous, whether items trigger actions, and which interactions must persist state.",
            },
          ],
        },
        {
          question: "How useState works and when to use it",
          answer:
            "useState stores mutable UI data that changes over time in response to user interactions or events (such as form inputs, active filters, modal visibility, or selected tab indexes) and schedules a re-render whenever updated.",
          followUps: [
            {
              question: "What should NOT be stored in React state?",
              answer:
                "Values that can be computed directly from existing props or state during render (such as filtered lists, totals, or formatted strings) should be derived rather than duplicated in state.",
            },
            {
              question: "Why does avoiding redundant state matter?",
              answer:
                "Maintaining a single source of truth prevents state desynchronization bugs and avoids redundant re-renders.",
            },
            {
              question: "How should state variables be named?",
              answer:
                "Name state variables after what they represent in the UI (such as searchQuery, selectedCategory, or isModalOpen) paired with matching set[Name] updater functions.",
            },
          ],
        },
        {
          question: "How list rendering and keys work in React",
          answer:
            "Arrays of data are transformed into JSX elements using Array.prototype.map. Each rendered item requires a unique, stable key derived from the data so React's reconciler can track identity accurately across renders.",
          followUps: [
            {
              question: "Why should array indexes be avoided as keys?",
              answer:
                "Index keys are only safe for permanently static lists. When items are reordered, filtered, inserted, or deleted, index keys cause React to mismatch DOM nodes and preserve stale component state on the wrong item.",
            },
            {
              question: "How do stable keys optimize list updates?",
              answer:
                "A stable ID key allows React to match existing DOM nodes to their corresponding data entries, preserving internal state and minimizing DOM mutations.",
            },
            {
              question: "Where should static list data be defined?",
              answer:
                "Constant mock or reference arrays should be declared outside the component function so they are allocated once rather than recreated on every render.",
            },
          ],
        },
        {
          question: "Props vs. state in React data flow",
          answer:
            "Props are read-only inputs passed downward from a parent component. State is mutable data owned locally by a component that triggers re-renders when updated, forming React's unidirectional data flow.",
          followUps: [
            {
              question: "When should state be lifted up?",
              answer:
                "When two or more sibling components must read or update the same piece of data, lift the state to their closest common ancestor and pass values and handlers down as props.",
            },
            {
              question: "How do callback props work?",
              answer:
                "A parent passes a function prop to a child. When an interaction occurs, the child invokes the callback with the relevant event or payload, keeping state ownership strictly in the parent.",
            },
            {
              question: "What are the warning signs of misplaced state?",
              answer:
                "Deep prop drilling through unrelated intermediate layers, or duplicated state across sibling components that drifts out of sync, indicate state needs to be relocated or consolidated.",
            },
          ],
        },
        {
          question: "How useEffect works and when to use it",
          answer:
            "useEffect synchronizes a React component with external systems outside the render cycle, such as network requests, DOM event listeners, timers, browser storage, or third-party subscriptions.",
          followUps: [
            {
              question: "What is the most common misuse of useEffect?",
              answer:
                "Using useEffect to compute derived values or mirror props into local state, which adds extra render passes when a plain render-time calculation would be simpler and faster.",
            },
            {
              question: "When is an effect cleanup function required?",
              answer:
                "Whenever an effect starts a persistent side effect (such as an interval, event listener, WebSocket connection, or AbortController) return a cleanup function to tear it down before re-runs and unmount.",
            },
            {
              question: "What belongs in the dependency array?",
              answer:
                "Every reactive value referenced inside the effect (including props, state, and values derived from them) so the effect always runs with fresh data and never captures stale closures.",
            },
          ],
        },
        {
          question: "How controlled inputs work in React",
          answer:
            "A controlled input binds its value attribute directly to React state and updates that state in an onChange handler. React acts as the single source of truth for the input's current value at all times.",
          followUps: [
            {
              question: "Where are controlled inputs most useful?",
              answer:
                "Live search fields, instant filters, real-time validation, conditional submit buttons, and formatted inputs where the UI must react immediately to every change.",
            },
            {
              question: "What are the trade-offs of controlled inputs?",
              answer:
                "They require explicit value/onChange wiring and trigger a re-render on each keystroke, which may require debouncing when driving expensive filtering or network requests.",
            },
            {
              question: "How is a controlled input reset programmatically?",
              answer:
                "Because the DOM input reflects React state, setting the bound state back to an empty string immediately clears the field.",
            },
          ],
        },
        {
          question: "Component composition and extraction boundaries",
          answer:
            "Extracting a subcomponent is warranted when a section of JSX acquires a distinct responsibility, reduces readability in the parent, or needs to be reused across multiple views.",
          followUps: [
            {
              question: "What is a clear example of component extraction?",
              answer:
                "In a product catalog, extracting a ProductCard isolates image fallbacks, pricing badges, and action buttons from the list container responsible for layout and filtering.",
            },
            {
              question: "When is it better not to extract a component?",
              answer:
                "When the markup is short, single-use, and tightly coupled to its parent; premature extraction adds indirection and file-switching without improving clarity.",
            },
            {
              question: "Which props should be passed to an extracted child?",
              answer:
                "Pass only the minimal data and callback props the child needs to fulfill its contract, avoiding leaking unrelated parent state.",
            },
          ],
        },
        {
          question: "CSS layout architecture and responsive design",
          answer:
            "Maintainable CSS combines clear class naming, modern layout primitives (Flexbox and CSS Grid), consistent spacing scales, and styling that stays decoupled from brittle DOM nesting.",
          followUps: [
            {
              question: "Which accessibility fundamentals belong in styling and markup?",
              answer:
                "Pairing semantic HTML (buttons for actions, links for navigation) with visible keyboard focus outlines, adequate touch targets, and WCAG-compliant color contrast.",
            },
            {
              question: "What is the right order of priorities when styling a UI?",
              answer:
                "Establish layout structure, spacing, typographic hierarchy, and interactive states first; add decorative flourishes and motion only after usability is solid.",
            },
            {
              question: "How do layouts adapt cleanly to tablet and mobile viewports?",
              answer:
                "Use fluid grid tracks (such as minmax and percentages) with targeted media or container queries where columns naturally need to wrap or stack.",
            },
          ],
        },
        {
          question: "Systematic debugging when blocked by an issue",
          answer:
            "Effective troubleshooting separates what is verified from what is assumed: state the expected behavior, observe the actual output, and isolate the failure step by step using simplified inputs, logs, or debugger breakpoints.",
          followUps: [
            {
              question: "How should data flow be traced during a React bug?",
              answer:
                "Check the pipeline in order: confirm the event handler fires, verify the state update receives the expected value, and then inspect the render logic consuming that state.",
            },
            {
              question: "How to distinguish a specification gap from a code defect",
              answer:
                "Ambiguous business rules or expected outputs require clarifying the specification first, whereas deterministic logic bugs are resolved by stepping through inputs and intermediate values.",
            },
            {
              question: "Why change only one variable at a time when debugging?",
              answer:
                "Modifying one hypothesis at a time keeps cause and effect clear, preventing accidental regressions and revealing the true root cause faster.",
            },
          ],
        },
        {
          question: "How TypeScript and type narrowing work",
          answer:
            "TypeScript catches contract mismatches across React props, component state, and API responses at compile time. Type narrowing safely refines union types or unknown values using typeof, in, instanceof, or discriminated unions without unsafe type assertions.",
          followUps: [
            {
              question: "What is the difference between unknown and any?",
              answer:
                "any disables type checking entirely and lets runtime errors slip through. unknown requires narrowing or validation before accessing properties or calling methods, making it safe for untrusted external data.",
            },
            {
              question: "Why prefer discriminated unions over multiple optional booleans?",
              answer:
                "When states are mutually exclusive (such as loading, error, and success) discriminated unions make impossible states unrepresentable, whereas separate booleans like isLoading and isError can both become true simultaneously.",
            },
            {
              question: "Does TypeScript replace runtime validation?",
              answer:
                "No. TypeScript types are erased during compilation, so external API payloads and user inputs still require runtime schema validation (for example with Zod).",
            },
          ],
        },
        {
          question: "Browser storage: localStorage, sessionStorage, and HttpOnly cookies",
          answer:
            "localStorage persists per origin across browser restarts, sessionStorage lasts only for the active tab session, and cookies are automatically attached to matching HTTP requests. For authentication tokens, HttpOnly Secure cookies are safer than localStorage because client-side JavaScript cannot read them if an XSS vulnerability occurs.",
          followUps: [
            {
              question: "What data belongs in localStorage vs. cookies?",
              answer:
                "Non-sensitive UI preferences such as theme, language, or draft filters fit localStorage or sessionStorage. Session identifiers and refresh tokens belong in HttpOnly, Secure, SameSite cookies.",
            },
            {
              question: "Why is localStorage risky for JWTs?",
              answer:
                "Any third-party script or XSS payload running on the page can read localStorage directly and exfiltrate the token, whereas HttpOnly cookies are inaccessible to JavaScript.",
            },
            {
              question: "What are the practical limits of Web Storage?",
              answer:
                "Web Storage is synchronous, string-only (requiring JSON.stringify/parse), and typically capped around 5 MB per origin, making IndexedDB or server persistence better for large datasets.",
            },
          ],
        },
        {
          question: "Web accessibility: ARIA, keyboard navigation, and focus management",
          answer:
            "Reliable accessibility starts with native semantic HTML before adding ARIA attributes. Interactive widgets such as menus, tabs, and dialogs must provide full keyboard navigation, visible focus states, and accurate ARIA state attributes like aria-expanded, aria-controls, and aria-live.",
          followUps: [
            {
              question: "What is the first rule of ARIA?",
              answer:
                "Do not add ARIA when a native HTML element already provides the required semantics and keyboard behavior, for example, use <button> instead of <div role='button'>.",
            },
            {
              question: "How should focus behave when opening and closing a dialog?",
              answer:
                "Move focus into the dialog on open, trap Tab navigation inside it while open, close on Escape, and restore focus to the triggering element on close.",
            },
            {
              question: "When are aria-live regions used?",
              answer:
                "Use aria-live='polite' for dynamic status updates that occur without moving focus, such as validation summaries, toast notifications, or live search result counts.",
            },
          ],
        },
      ],
    },
    afterLiveCodingQuestions: {
      title: "Code Quality, Testing & Performance",
      intro:
        "Production engineering principles covering refactoring, edge cases, React performance, Core Web Vitals, accessibility, testing strategies, and async race conditions.",
      questions: [
        {
          question: "Hardening a working implementation for production",
          answer:
            "Moving code from prototype to production starts by protecting core user flows with automated tests, handling edge cases, and refining state naming and component boundaries for long-term readability.",
          followUps: [
            {
              question: "What improvements reduce risk the fastest?",
              answer:
                "Automated tests covering critical paths and explicit handling of empty, invalid, and failed data states prevent the most impactful regressions.",
            },
            {
              question: "What changes should be avoided during early refactoring?",
              answer:
                "Avoid introducing heavy libraries or complex global state managers unless measurable application scale or cross-cutting requirements justify them.",
            },
            {
              question: "How is code readability improved without changing behavior?",
              answer:
                "Ensure variable, state, and function names express intent clearly, and extract deeply nested conditional JSX into small, well-named helper functions or subcomponents.",
            },
          ],
        },
        {
          question: "Identifying and handling frontend edge cases",
          answer:
            "Robust UI components explicitly account for empty arrays, long or overflowing strings, duplicate identifiers, missing fields, slow network responses, and rapid repeated user clicks.",
          followUps: [
            {
              question: "How should a list component handle empty datasets?",
              answer:
                "Render a clear empty-state message explaining why no items appear (e.g., no search matches or empty catalog) rather than leaving a blank container or throwing an error.",
            },
            {
              question: "How should edge cases be prioritized?",
              answer:
                "Address cases that crash rendering (such as null dereferences) or break user trust first, followed by common boundary inputs like zero results or duplicate values.",
            },
            {
              question: "How should invalid user input be handled in forms?",
              answer:
                "Validate close to the input field, normalize whitespace where appropriate, display specific inline error messages, and prevent submission until constraints are met.",
            },
          ],
        },
        {
          question: "React rendering performance and scaling large datasets",
          answer:
            "Small datasets benefit most from simple, readable code. As datasets grow, targeted techniques such as input debouncing, pagination, memoized computations, and list virtualization keep rendering responsive.",
          followUps: [
            {
              question: "When is useMemo actually beneficial?",
              answer:
                "Use useMemo when a calculation is demonstrably expensive and runs frequently with unchanged inputs, or when a stable object/array reference is needed for a memoized child.",
            },
            {
              question: "How to determine whether optimization is needed",
              answer:
                "Measure before optimizing: inspect React DevTools Profiler recordings, browser performance traces, input latency, and dropped frames to confirm a real bottleneck.",
            },
            {
              question: "What is an effective first optimization for live search over large lists?",
              answer:
                "Debouncing rapid keystrokes prevents redundant filtering or API requests on every character, and pagination bounds the number of DOM nodes rendered at once.",
            },
          ],
        },
        {
          question: "Designing reusable components and custom hooks",
          answer:
            "Reusable UI separates data fetching and business logic from presentation, using props for configuration, callbacks for actions, and children composition for flexible layout slots.",
          followUps: [
            {
              question: "What anti-pattern makes reusable components hard to maintain?",
              answer:
                "Building overly generic components overloaded with dozens of boolean flags before multiple genuine use cases exist.",
            },
            {
              question: "How does the Rule of Three prevent over-engineering?",
              answer:
                "Keep the first implementation tailored to its immediate need and extract a shared abstraction once similar requirements appear across multiple distinct parts of the application.",
            },
            {
              question: "When is a custom hook the right abstraction?",
              answer:
                "When stateful behavior (such as localStorage synchronization, media query matching, debouncing, or fetch lifecycles) needs to be reused across multiple components independently of markup.",
            },
          ],
        },
        {
          question: "Behavior-driven testing for React components",
          answer:
            "Effective frontend tests verify observable user behavior: checking that elements render, interactions update the UI accurately, and loading, empty, and error states communicate clearly.",
          followUps: [
            {
              question: "How do unit tests and integration tests complement each other?",
              answer:
                "Fast unit tests cover pure utility functions and formatters, while component integration tests with React Testing Library validate rendering, events, and state transitions together.",
            },
            {
              question: "What should component tests avoid asserting?",
              answer:
                "Avoid testing internal state shapes, private helper calls, or brittle CSS class names, those break on harmless refactors without catching user-facing bugs.",
            },
            {
              question: "How is an empty-list state tested reliably?",
              answer:
                "Render the component with an empty array or simulate a non-matching search query, then assert that the accessible empty-state message appears in the DOM.",
            },
          ],
        },
        {
          question: "Prioritizing technical debt and iteration",
          answer:
            "When iterating on a working feature, highest impact comes from adding automated integration tests, hardening error and loading states, verifying keyboard accessibility, and refining responsive polish.",
          followUps: [
            {
              question: "What order of priorities keeps delivery reliable?",
              answer:
                "First eliminate defects that break core workflows or cause silent failures; second ensure accessibility and readability; third refine visual polish and micro-interactions.",
            },
            {
              question: "How should incomplete work or known trade-offs be handed off?",
              answer:
                "Document what is verified and working, list deliberate scope trade-offs, and outline concrete next steps so any teammate can continue without guesswork.",
            },
            {
              question: "What belongs in technical documentation vs. code comments?",
              answer:
                "Put architectural decisions, setup steps, and known limitations in the README, and reserve inline comments for non-obvious invariants, edge cases, or external API constraints.",
            },
          ],
        },
        {
          question: "Modeling asynchronous loading, empty, and error states",
          answer:
            "Async views should model loading, error, empty, and populated success states explicitly so the interface always communicates clearly and never drops users onto an unexplained blank screen.",
          followUps: [
            {
              question: "How should async state be structured?",
              answer:
                "Prefer a status union ('idle' | 'loading' | 'error' | 'success') (or a discriminated union carrying data/error per state) over independent booleans that can conflict.",
            },
            {
              question: "Why treat empty data differently from an error?",
              answer:
                "An empty result set means the request succeeded with zero matches. Rendering a neutral empty state instead of an error banner accurately reflects system status.",
            },
            {
              question: "How can jarring loading flickers be avoided?",
              answer:
                "Preserve previous data while refreshing in the background, delay spinners briefly for fast responses, or render layout-preserving skeletons that prevent content shifts.",
            },
          ],
        },
        {
          question: "Practical accessibility auditing for interactive UI",
          answer:
            "Accessible interfaces rely on semantic HTML: explicit labels for inputs, native buttons and links for controls, logical heading order, and visible focus indicators for keyboard users.",
          followUps: [
            {
              question: "What is the fastest manual accessibility check?",
              answer:
                "Operate the entire component using only Tab, Shift+Tab, Enter, Space, and Escape to verify every control is reachable, clearly focused, and operable without a mouse.",
            },
            {
              question: "Which high-impact accessibility fixes take the least effort?",
              answer:
                "Associating every form control with a <label> (or aria-label), replacing clickable <div> elements with <button>, and writing descriptive action text.",
            },
            {
              question: "What accessibility requirements apply to modal dialogs?",
              answer:
                "Apply role='dialog' (or native <dialog>), aria-modal='true', an accessible heading via aria-labelledby, focus trapping, Escape-to-close, and focus restoration on close.",
            },
          ],
        },
        {
          question: "Root-cause debugging workflow",
          answer:
            "Reliable debugging reproduces the defect consistently, traces data across event handler, state update, props, and render output, tests hypotheses with logs or breakpoints, and fixes the root cause rather than masking symptoms.",
          followUps: [
            {
              question: "How does step-by-step isolation narrow down a UI bug?",
              answer:
                "Confirm the trigger fires, inspect whether state receives the expected next value, and then verify whether JSX transforms that state accurately, eliminating layers one by one.",
            },
            {
              question: "How to prevent trial-and-error guessing during debugging",
              answer:
                "Formulate a single falsifiable hypothesis, test it with a targeted log or breakpoint, and change one thing at a time before applying a fix.",
            },
            {
              question: "What steps follow after a bug fix is applied?",
              answer:
                "Verify the original reproduction path, check adjacent edge cases, and add a regression test so the same failure cannot silently return.",
            },
          ],
        },
        {
          question: "Evaluating architectural trade-offs and simplicity",
          answer:
            "Matching technical complexity to actual requirements avoids premature abstraction. A direct, minimal implementation stays easy to reason about while leaving clean seams to introduce hooks, subcomponents, or caching as scale grows.",
          followUps: [
            {
              question: "When is additional architectural complexity justified?",
              answer:
                "When concrete requirements demand it, such as shared state across distant views, high-frequency updates, or datasets large enough to require pagination or virtualization.",
            },
            {
              question: "How should technical trade-offs be documented or reviewed?",
              answer:
                "State the chosen approach, the constraints that drove it, what was intentionally deferred, and the clear upgrade path if requirements expand.",
            },
            {
              question: "Why does simplicity improve long-term maintainability?",
              answer:
                "Simpler code has fewer failure modes, onboards teammates faster, and is easier to test and refactor when product requirements evolve.",
            },
          ],
        },
        {
          question: "Core Web Vitals and rendering performance",
          answer:
            "Real user performance is measured through Core Web Vitals: LCP (loading speed of the primary content), INP (responsiveness to user interactions), and CLS (visual layout stability). In React, profile before optimizing and apply memoization, code splitting, or virtualization only where measurements confirm bottlenecks.",
          followUps: [
            {
              question: "What are the trade-offs of React.memo, useMemo, and useCallback?",
              answer:
                "They add memory overhead, prop-comparison work, and code complexity. Wrapping cheap components or trivial values can hurt readability without gains; apply them when preventing expensive re-renders or stabilizing references for memoized children.",
            },
            {
              question: "How is a poor INP score improved?",
              answer:
                "Break up long main-thread tasks, keep click and input handlers lightweight, defer non-urgent UI updates with useTransition, and eliminate unnecessary component re-renders.",
            },
            {
              question: "What commonly causes CLS and how is it fixed?",
              answer:
                "Images without explicit dimensions, late-loading web fonts, and banners injected above existing content. Reserve space with width/height or CSS aspect-ratio and use font-display: swap.",
            },
          ],
        },
        {
          question: "Testing strategy: Unit, Integration, and E2E",
          answer:
            "A balanced testing strategy layers fast unit tests for pure logic, integration tests (such as React Testing Library with mocked network boundaries) for component workflows, and a focused suite of E2E tests (such as Playwright) for critical business journeys like authentication and checkout.",
          followUps: [
            {
              question: "Which testing layer gives the highest return on investment?",
              answer:
                "Integration tests typically offer the strongest confidence-to-speed ratio in frontend apps because they verify components, state, and API contracts together without full-browser E2E overhead.",
            },
            {
              question: "What should be mocked vs. kept real in tests?",
              answer:
                "Mock network boundaries (e.g., with MSW) and non-deterministic APIs like clocks or randomness, while keeping child components and internal hooks real so tests survive refactors.",
            },
            {
              question: "How are flaky E2E tests prevented?",
              answer:
                "Locate elements by accessible roles or labels instead of fragile CSS selectors, rely on auto-waiting assertions instead of hardcoded sleeps, and isolate test data per run.",
            },
          ],
        },
        {
          question: "Handling race conditions and request cancellation in React",
          answer:
            "When rapid user input triggers overlapping API requests, an older slower response can overwrite a newer one. Canceling stale requests with AbortController inside useEffect cleanup (or delegating to TanStack Query) prevents out-of-order state updates.",
          followUps: [
            {
              question: "How does React StrictMode help catch missing effect cleanups?",
              answer:
                "In development, StrictMode mounts, unmounts, and remounts components to expose missing cleanups, such as uncancelled fetches, duplicate event listeners, or leaked timers.",
            },
            {
              question: "How to prevent race conditions when AbortController is unavailable",
              answer:
                "Declare a local boolean flag (let ignore = false) inside useEffect, set ignore = true in the cleanup function, and skip calling setState if ignore is true when the promise resolves.",
            },
            {
              question: "Why use TanStack Query or SWR in larger applications?",
              answer:
                "They provide request deduplication, stale-while-revalidate caching, retries, pagination, and race-condition safety out of the box, removing error-prone useEffect fetch boilerplate.",
            },
          ],
        },
      ],
    },
    portfolioBackgroundQuestions: {
      title: "Engineering Foundations & Workflow",
      intro:
        "A practical reference on core developer competencies, engineering workflows, and UX standards. Use this structure to organize your own profile notes and projects and filter topics based on the areas your work covers.",
      questions: [
        {
          question: "Structuring a clear technical profile",
          answer:
            "A well-structured engineering profile covers three layers: current specialization (such as modern React frontend development), the analytical or creative foundation that informs problem-solving, and the concrete web applications and systems built.",
        },
        {
          question: "Core drivers of frontend engineering",
          answer:
            "Frontend engineering sits at the intersection of logical state architecture, modular component design, and human-centered interaction, turning ideas into responsive, interactive software used directly by people.",
        },
        {
          question: "End-to-end product craftsmanship",
          answer:
            "Strong software craftsmanship spans taking a problem from initial specification to maintainable production code: solving real user needs cleanly, prioritizing code clarity, and continuously refining engineering skills.",
        },
        {
          question: "Organizing a frontend technology stack by depth",
          answer:
            "A practical skill map separates daily core fundamentals (HTML, CSS, JavaScript, React, routing, and Git) from expanding production capabilities (TypeScript, REST APIs, Node.js, and automated testing).",
        },
        {
          question: "Effective engineering workflows in teams",
          answer:
            "Disciplined team delivery relies on breaking complex goals into small, verifiable tasks, writing self-documenting code, engaging constructively in code reviews, and communicating blockers early.",
        },
        {
          question: "What defines a high-quality web user experience",
          answer:
            "Great web UX combines speed, accessibility, and clarity: semantic HTML, WCAG compliance, fast rendering performance, intuitive navigation, and responsive layouts that work consistently across devices.",
        },
        {
          question: "Hallmarks of a strong engineering environment",
          answer:
            "Healthy engineering teams balance product quality, user experience, constructive mentorship, and clear technical standards, creating space for both reliable delivery and continuous learning.",
        },
        {
          question: "High-leverage skills for modern frontend growth",
          answer:
            "High-impact areas for ongoing technical mastery include strict TypeScript for type-safe contracts, fullstack API integration, automated integration and E2E testing, and performance profiling.",
        },
      ],
    },
    portfolioProjectQuestions: {
      title: "Project Architecture & Case Studies",
      intro:
        "Architectural study guides examining how fullstack APIs, production websites, routed React apps, and team codebases are designed. Use this layout as a template to document your own projects and filter topics by what each project contains (React, State, API, Backend, etc.).",
      questions: [
        {
          question: "Fullstack architecture case study: Order REST API",
          answer:
            "An order and resource REST API models menu items, shopping carts, orders, and lifecycle statuses. Architecting this flow exercises CRUD endpoints, relational or document schemas, authentication middleware, and protected routes.",
          followUps: [
            {
              question: "Why is an order workflow an instructive backend architecture?",
              answer:
                "It connects multiple domain entities with clear invariants: route structure, data validation, state transitions across order statuses, and predictable HTTP responses consumed by the frontend.",
            },
            {
              question: "Where must endpoint security be enforced?",
              answer:
                "Security must always be enforced on the backend. Frontend routing and UI controls improve UX, but the server must independently validate tokens and permissions on every request.",
            },
            {
              question: "How does understanding backend design improve frontend code?",
              answer:
                "Understanding server boundaries clarifies what clean API contracts look like: semantic HTTP status codes, consistent JSON shapes, and actionable error payloads.",
            },
          ],
        },
        {
          question: "Production business website architecture",
          answer:
            "A production corporate website built with React, Vite, and Framer Motion prioritizes responsive layout, clear information architecture, reliable contact flows, SEO metadata, WCAG accessibility, and automated custom-domain deployment.",
          followUps: [
            {
              question: "What drives architectural priorities on a business site?",
              answer:
                "Visitors must grasp the offering immediately and reach contact flows without friction, making semantic structure, readable typography, fast initial load, and clear calls to action top priorities.",
            },
            {
              question: "How does a production website differ from a coding exercise?",
              answer:
                "Production sites must be reliable and trustworthy end to end: covering mobile responsiveness, form error handling, search engine indexing, performance budgets, and ongoing maintainability.",
            },
            {
              question: "Which engineering areas are central to shipping a business site?",
              answer:
                "Modular component architecture, responsive CSS, purposeful motion with reduced-motion support, SEO fundamentals, accessibility compliance, and CI/CD deployment pipelines.",
            },
          ],
        },
        {
          question: "Multi-view React application: Routing, APIs, and State",
          answer:
            "A multi-view React application combines modular component architecture, client-side routing, external REST API integration, and cross-view state management around dynamic datasets.",
          followUps: [
            {
              question: "How do API-driven apps and routed apps exercise different patterns?",
              answer:
                "API-driven views emphasize asynchronous lifecycles, loading skeletons, and error resilience, while routed apps exercise URL parameters, nested layouts, protected routes, and state persistence.",
            },
            {
              question: "What architectural problems does client-side routing solve?",
              answer:
                "Routing maps application views cleanly to shareable URLs, preserving intuitive transitions between catalog lists, detail pages, and multi-step flows.",
            },
            {
              question: "How does component decomposition keep a multi-view app scalable?",
              answer:
                "Breaking interfaces into focused building blocks (cards, lists, detail panels, and reusable controls) keeps each module readable, testable, and easy to evolve.",
            },
          ],
        },
        {
          question: "Designing an effective technical portfolio site",
          answer:
            "A well-engineered portfolio organizes projects, technical skills, and contact links for quick scanning, backed by responsive design, accessibility, SEO fundamentals, and fast asset loading.",
          followUps: [
            {
              question: "What architectural qualities should a portfolio demonstrate?",
              answer:
                "Clean HTML/CSS fundamentals, structured React composition, clear performance habits, and concise technical documentation of each featured system.",
            },
            {
              question: "How does iterative refinement improve a portfolio over time?",
              answer:
                "Refining layout hierarchy, copy clarity, mobile usability, and case-study framing ensures readers immediately understand each project's problem, stack, and outcome.",
            },
            {
              question: "How should technical project case studies be written?",
              answer:
                "Keep descriptions concrete: state the problem solved, key architectural decisions and trade-offs, technologies used, and measurable outcomes.",
            },
          ],
        },
        {
          question: "Prototyping custom tools and workflow utilities",
          answer:
            "Building small utilities (such as real-time chat translators or streaming helpers) provides hands-on experience with API integrations, JSON streaming, polling, text processing, and workflow automation.",
          followUps: [
            {
              question: "Why do self-directed utility projects accelerate learning?",
              answer:
                "Solving a concrete workflow bottleneck forces end-to-end thinking about data flow, error handling, ergonomics, and whether the software genuinely saves time.",
            },
            {
              question: "Which engineering skills do prototype utilities exercise?",
              answer:
                "API integration, rapid prototyping, automation scripting, and decomposing open-ended ideas into working, verifiable increments.",
            },
            {
              question: "How to scope a prototype tool effectively",
              answer:
                "Target a specific, repetitive friction point with a clear feedback loop so usability and reliability can be validated immediately in real use.",
            },
          ],
        },
        {
          question: "Collaboration and ownership in team codebases",
          answer:
            "Effective contributors in team projects combine technical execution with coordination: decomposing user stories, implementing and testing features, polishing UI details, and communicating early when requirements shift.",
          followUps: [
            {
              question: "How should teams resolve ambiguous requirements?",
              answer:
                "Surface the exact uncertainty early and propose concrete next steps, such as aligning on API data contracts or splitting a large feature into smaller, testable milestones.",
            },
            {
              question: "How to manage changes that impact shared code",
              answer:
                "Coordinate proactively before introducing breaking changes to shared data models, routes, API payloads, or reusable UI components.",
            },
            {
              question: "What engineering habits strengthen team culture?",
              answer:
                "Structured problem-solving, clear pull requests, readable code, and pragmatic collaboration focused on making shared systems easier for everyone to maintain.",
            },
          ],
        },
        {
          question: "Evolving and hardening existing projects",
          answer:
            "Maturing a codebase over time focuses on expanding test coverage, tightening accessibility, strengthening modularity and performance, and adopting tools like TypeScript, Next.js, Docker, and WebSockets where appropriate.",
          followUps: [
            {
              question: "Which codebase improvements deliver the highest foundational value?",
              answer:
                "Automated testing and accessibility come first because they safeguard reliability and inclusivity; structural modularity and performance tuning build cleanly on that foundation.",
            },
            {
              question: "Why adopt TypeScript as a codebase grows?",
              answer:
                "Static type checking catches contract mismatches early and makes refactoring props, API payloads, and shared state models significantly safer.",
            },
            {
              question: "What does strong end-to-end backend integration entail?",
              answer:
                "Managing the full request lifecycle cleanly: schema validation, secure authentication, structured error propagation, and responsive client-side state updates.",
            },
          ],
        },
      ],
    },
    githubRepoQuestions: {
      title: "Reference Project Architectures",
      intro:
        "Reference project archetypes demonstrating how fullstack APIs, data dashboards, multi-view stores, and vanilla JS engines are structured. You can add your own projects directly on this page to keep your portfolio organized and filter projects by the technologies they contain.",
      projects: [
        {
          id: "fullstack-api",
          interviewAngle:
            "Key architectural focus: server-side input validation, JWT-protected route middleware, schema modeling, and consistent HTTP status code contracts for frontend clients.",
        },
        {
          id: "react-dashboard",
          interviewAngle:
            "Key architectural focus: asynchronous request lifecycles, loading skeletons, resilient error boundaries, and modular UI components driven by external REST payloads.",
        },
        {
          id: "store-routing",
          interviewAngle:
            "Key architectural focus: client-side route hierarchy and URL parameters with React Router, paired with custom hooks that encapsulate localStorage persistence.",
        },
        {
          id: "serverless-board",
          interviewAngle:
            "Key architectural focus: event-driven request routing through API Gateway, stateless on-demand Lambda execution, and managed NoSQL persistence in DynamoDB.",
        },
        {
          id: "vanilla-engine",
          interviewAngle:
            "Key architectural focus: framework-free JavaScript fundamentals including DOM event delegation, event-loop timing, pure game-state transitions, and clean separation of logic from rendering.",
        },
      ],
      questions: [
        {
          question: "What architecture best demonstrates fullstack and backend fundamentals?",
          answer:
            "A REST API paired with persistent storage, such as Node.js and Express with CRUD routes, JWT authentication, MongoDB or SQL schemas, and OpenAPI/Swagger documentation, or a serverless stack with AWS Lambda and DynamoDB.",
        },
        {
          question: "What patterns define a strong external-API frontend project?",
          answer:
            "Clean asynchronous data fetching, distinct loading/error/empty states, search filtering or pagination, request cancellation, and responsive rendering of third-party datasets.",
        },
        {
          question: "How do multi-view applications exercise routing and persistent state?",
          answer:
            "Connected flows like catalog, detail view, cart, and checkout demonstrate dynamic route parameters, nested layouts, shared state across views, and persistence via localStorage or backend sync.",
        },
        {
          question: "What engineering qualities define a production business website?",
          answer:
            "Fast initial load, clear visual hierarchy, responsive breakpoints, validated contact flows, WCAG accessibility compliance, SEO metadata, and reliable deployment under a custom domain.",
        },
        {
          question: "Why do foundational vanilla JS and HTML/CSS projects still matter?",
          answer:
            "Framework-free projects build and verify core platform fluency: DOM events, state machines, semantic markup, and responsive CSS layout without relying on framework abstractions.",
        },
        {
          question: "How to evaluate which architectural patterns fit a given engineering role",
          answer:
            "Frontend-focused systems prioritize component architecture, state modeling, accessibility, and browser performance, whereas fullstack systems emphasize API contracts, authentication, data modeling, and database persistence.",
        },
      ],
    },
  },
  fullstackQuestions: {
    fullstackBeforeQuestions: {
      title: "Fullstack & API Fundamentals",
      intro:
        "Core fullstack architecture principles covering frontend-backend boundaries, REST API design, validation, authentication, SQL vs. NoSQL indexing, pagination, and caching.",
      questions: [
        {
          question: "Separation of responsibilities between frontend and backend",
          answer:
            "Clean fullstack architecture enforces a strict separation of concerns: the frontend delivers a responsive user interface and formats requests, while the backend enforces business rules, validates input, protects data, and returns semantic HTTP responses.",
        },
        {
          question: "Principles of REST API design",
          answer:
            "REST API design starts by modeling core domain resources (such as users, products, and orders) then mapping predictable endpoints, standard HTTP methods (GET, POST, PUT, PATCH, DELETE), and consistent JSON response shapes.",
        },
        {
          question: "Why validation must happen on both frontend and backend",
          answer:
            "Frontend validation provides immediate usability feedback, while backend validation serves as the authoritative security boundary because client-side checks can always be bypassed.",
        },
        {
          question: "How authentication and authorization span frontend and backend",
          answer:
            "The frontend tracks session state and attaches credentials or cookies to requests, while the backend cryptographically verifies identity and enforces resource-level authorization before executing any action.",
        },
        {
          question: "SQL vs. NoSQL and how database indexing works",
          answer:
            "Relational SQL databases (such as PostgreSQL) fit structured data with joins and ACID transaction guarantees, while NoSQL databases (such as MongoDB or DynamoDB) fit flexible document models or high-throughput key-value workloads. Indexes accelerate read queries by avoiding full table scans at the cost of extra storage and write overhead.",
          followUps: [
            {
              question: "Why does column order matter in a composite index?",
              answer:
                "A B-tree composite index on (user_id, created_at) accelerates queries filtering on user_id alone or on both columns, but cannot efficiently serve queries filtering solely on created_at.",
            },
            {
              question: "Why should every column in a table not be indexed?",
              answer:
                "Every INSERT, UPDATE, and DELETE must update all affected indexes, increasing write latency, lock contention, and disk consumption.",
            },
            {
              question: "How to verify whether a query uses an index",
              answer:
                "Run EXPLAIN ANALYZE in SQL (or explain() in MongoDB) to inspect the execution plan and compare sequential scans against index scans.",
            },
          ],
        },
        {
          question: "REST pagination (offset vs. cursor) and error contracts",
          answer:
            "Offset pagination (page/limit) is straightforward and supports jumping to arbitrary pages, but degrades at deep offsets and can duplicate or skip rows under concurrent writes. Cursor pagination uses a stable marker (such as an ID or timestamp) for consistent performance. Pair endpoints with a uniform JSON error contract so clients handle failures predictably.",
          followUps: [
            {
              question: "When is offset pagination still appropriate?",
              answer:
                "For small, relatively static admin tables or search views where users require numbered page links and total page counts.",
            },
            {
              question: "Why must raw stack traces never be returned in API error responses?",
              answer:
                "Stack traces expose internal file paths, dependency versions, and database internals to attackers. Log full diagnostics on the server with a request ID and return a sanitized, structured error payload to clients.",
            },
            {
              question: "When to return HTTP 400 vs. HTTP 422",
              answer:
                "HTTP 400 Bad Request signals malformed syntax or invalid JSON, whereas HTTP 422 Unprocessable Entity signals syntactically valid payloads that violate domain or field validation rules.",
            },
          ],
        },
        {
          question: "Caching strategies and cache invalidation",
          answer:
            "Caching lowers database load and response latency across multiple tiers: browser and CDN caching via HTTP headers (Cache-Control, ETag) and server-side caching via Redis using the cache-aside pattern. The core trade-off is freshness versus speed, governed by TTLs and explicit invalidation on writes.",
          followUps: [
            {
              question: "How does the cache-aside pattern work with Redis?",
              answer:
                "The API checks Redis first; on a cache hit it returns immediately. On a miss, it queries the database, populates Redis with a TTL, and returns the fresh value.",
            },
            {
              question: "How do ETag headers reduce bandwidth?",
              answer:
                "The server attaches an ETag hash to the response. On later requests the client sends If-None-Match; if the resource is unchanged, the server responds with 304 Not Modified and an empty body.",
            },
            {
              question: "What is a cache stampede and how is it mitigated?",
              answer:
                "A cache stampede occurs when a popular cache entry expires and many concurrent requests hit the database simultaneously. Mitigate it with request coalescing/locking, jittered TTLs, or stale-while-revalidate.",
            },
          ],
        },
      ],
    },
    fullstackAfterQuestions: {
      title: "Security, Reliability & Production",
      intro:
        "Production backend and fullstack practices covering web security, HTTP semantics, frontend error mapping, end-to-end testing, rate limiting, idempotency, and observability.",
      questions: [
        {
          question: "Core security hardening for fullstack applications",
          answer:
            "Production security requires server-side validation of all inputs, authenticated sessions or JWTs stored in HttpOnly cookies, strict minimization of sensitive fields in API responses, and managing secrets exclusively via environment variables or a secret manager.",
        },
        {
          question: "Standard HTTP status codes in REST APIs",
          answer:
            "Use 200 OK for successful reads/updates, 201 Created for new resources, 400 Bad Request for malformed input, 401 Unauthorized when authentication is missing or invalid, 403 Forbidden when permissions are insufficient, 404 Not Found for missing resources, and 500 Internal Server Error for unexpected server failures.",
        },
        {
          question: "Handling backend API errors cleanly in the frontend",
          answer:
            "Model loading, error, and success states explicitly on the client. When the backend returns structured field-level validation errors, map and display each message adjacent to its corresponding form input.",
        },
        {
          question: "End-to-end testing across API and frontend",
          answer:
            "Combine backend API tests asserting success responses and error status codes with frontend integration tests confirming that loading states, error banners, empty lists, and form submissions render accurately.",
        },
        {
          question: "Preventing XSS, CSRF, and SQL injection",
          answer:
            "Each major web vulnerability targets a distinct layer: prevent SQL injection with parameterized queries or ORMs, prevent XSS by escaping untrusted output (avoiding raw HTML injection) and enforcing a Content Security Policy, and prevent CSRF with SameSite cookies plus anti-CSRF tokens on state-changing requests.",
          followUps: [
            {
              question: "Does React completely eliminate XSS risks?",
              answer:
                "React escapes text nodes by default, blocking most XSS vectors, but vulnerabilities can still arise through dangerouslySetInnerHTML, unsanitized javascript: URLs in href attributes, or unsafe third-party scripts.",
            },
            {
              question: "How does SameSite=Lax defend against CSRF?",
              answer:
                "It stops browsers from attaching session cookies to cross-site POST requests initiated by external origins while preserving cookies on top-level GET navigations.",
            },
            {
              question: "What is the difference between authentication and authorization?",
              answer:
                "Authentication verifies who the caller is (returning 401 Unauthorized when missing or invalid), whereas authorization checks whether that identity has permission to act on the target resource (returning 403 Forbidden).",
            },
          ],
        },
        {
          question: "Rate limiting and idempotent APIs",
          answer:
            "Rate limiting shields backend endpoints from abuse and traffic spikes by capping requests per IP, user, or API key and returning HTTP 429 Too Many Requests. Idempotency guarantees that retrying the same mutation (such as creating an order or processing a payment) produces the same result without duplicate side effects.",
          followUps: [
            {
              question: "Which HTTP methods are idempotent by specification?",
              answer:
                "GET, PUT, and DELETE are defined as idempotent, whereas POST is not, which is why POST endpoints for orders or payments require a server-tracked Idempotency-Key.",
            },
            {
              question: "Which response headers help clients respect rate limits?",
              answer:
                "Return HTTP 429 alongside Retry-After (and optionally RateLimit-Remaining and RateLimit-Reset) so clients back off cleanly instead of retrying aggressively.",
            },
            {
              question: "Where should rate-limit counters live in a multi-instance backend?",
              answer:
                "Store counters in a shared low-latency store such as Redis using atomic increments or a sliding-window/token-bucket script so limits are enforced uniformly across all instances.",
            },
          ],
        },
        {
          question: "Logging, monitoring, and debugging production issues",
          answer:
            "Production observability combines structured JSON logs tagged with correlation/request IDs, error tracking (such as Sentry), and latency/error-rate metrics so failures can be traced rapidly across services. Logs should capture endpoint, status code, and duration while redacting passwords, tokens, and personal data.",
          followUps: [
            {
              question: "Why prefer structured JSON logs over plain console.log strings?",
              answer:
                "Structured logs can be indexed, filtered, and alerted on by fields like statusCode, userId, or requestId inside log aggregators, dramatically speeding up incident triage.",
            },
            {
              question: "How does a correlation ID work?",
              answer:
                "A unique identifier generated at the API gateway or initial request entry point and propagated across downstream services and error responses, enabling end-to-end tracing of a single request.",
            },
            {
              question: "Which API metrics should be monitored first?",
              answer:
                "Track the four golden signals: request rate, error rate (especially 5xx), latency percentiles (p95/p99 rather than averages alone), and resource saturation (CPU, memory, and database connections).",
            },
          ],
        },
      ],
    },
    fullstackProjectQuestions: {
      title: "Fullstack Architecture Patterns",
      intro:
        "How frontend interfaces, API gateways, backend services, and persistent databases connect in end-to-end fullstack architectures.",
      questions: [
        {
          question: "How a serverless cloud architecture works",
          answer:
            "A serverless architecture pairs a frontend client (such as React) with managed cloud services like AWS API Gateway, Lambda functions, and DynamoDB. HTTP requests route through API Gateway, trigger stateless functions on demand without managing dedicated servers, and persist records in a managed NoSQL store.",
        },
        {
          question: "Architecting an order and shopping cart REST API",
          answer:
            "An e-commerce order API coordinates menus, carts, and checkout flows through clean REST endpoints, normalized or embedded database schemas, strict validation, and predictable HTTP status codes supporting the full purchase lifecycle.",
        },
        {
          question: "CRUD API architecture with JWT authentication and MongoDB",
          answer:
            "A resource API backed by MongoDB demonstrates core fullstack building blocks: RESTful CRUD handlers, JWT verification middleware, ownership checks on protected routes, and structured schema modeling beyond the UI layer.",
        },
        {
          question: "Connecting the fullstack data lifecycle end to end",
          answer:
            "End-to-end fullstack fluency means tracing how user actions flow from UI components through HTTP requests, backend validation, and database persistence, and back into responsive loading, error, and success states in the browser.",
        },
      ],
    },
  },
};
