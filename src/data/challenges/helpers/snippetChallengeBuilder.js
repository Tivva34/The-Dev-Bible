import { challengeInterviewTranslations } from "../i18n/challengeTranslations.js";
import { hardcodedChallengeCommentsMap } from "../i18n/codeCommentsMap.js";
import {
  toPracticeCodeComment,
  toPracticeText,
} from "../../../i18n/practiceVoice.js";
/**
 * snippetChallengeBuilder.js
 * Generates snippet-based challenges with full bilingual support (SV / EN)
 * and Interview / Practice voice modes.
 */

export const commonSnippetFollowUpsSv = [
  {
    question: "Varför valde du den här strukturen?",
    answer:
      "Jag börjar med en enkel struktur som löser kravet tydligt. Om komponenten växer kan jag bryta ut logik eller mindre komponenter.",
  },
  {
    question: "Vilka edge cases tänker du på?",
    answer:
      "Jag tänker på tom data, fel input, snabba klick och att UI:t fortfarande ska visa ett tydligt state.",
  },
];

export const commonSnippetFollowUpsEn = [
  {
    question: "Why did you choose this structure?",
    answer:
      "I start with a straightforward architecture that satisfies the requirement clearly. As complexity increases, I can decompose logic into custom hooks or smaller sub-components.",
  },
  {
    question: "Which edge cases are top of mind?",
    answer:
      "I consider empty datasets, invalid inputs, rapid user clicks, and ensuring the interface consistently communicates clear operational feedback.",
  },
];

export const commonSnippetFollowUpsPracticeSv = [
  {
    question: "Varför används den här strukturen?",
    answer:
      "Strukturen håller lösningen enkel och tydlig för grundkravet. När komponenten växer kan logik brytas ut till hjälpfunktioner eller mindre delkomponenter.",
  },
  {
    question: "Vilka edge cases är viktiga att hantera?",
    answer:
      "Viktiga fall att hantera är tom data, ogiltig input, snabba upprepade klick och att UI:t alltid visar ett tydligt state.",
  },
];

export const commonSnippetFollowUpsPracticeEn = [
  {
    question: "Why is this structure used?",
    answer:
      "This structure keeps the implementation straightforward and focused on the core requirement. As complexity increases, logic can be decomposed into custom hooks or smaller sub-components.",
  },
  {
    question: "Which edge cases are important to handle?",
    answer:
      "Important edge cases include empty datasets, invalid inputs, rapid repeated clicks, and ensuring the interface consistently communicates clear operational feedback.",
  },
];

export const commonSnippetFollowUps = commonSnippetFollowUpsSv;

const lineCommentsMap = {
  "import ": {
    sv: "Här tar jag in det jag behöver för komponenten.",
    en: "Here I import what is needed for the component.",
    practiceSv: "Importerar de beroenden som komponenten använder.",
    practiceEn: "Imports the dependencies required by the component.",
  },
  "export default": {
    sv: "Här exporterar jag komponenten som uppgiften ska rendera.",
    en: "Here I export the component that the challenge should render.",
    practiceSv: "Exporterar komponenten som ska renderas.",
    practiceEn: "Exports the component to be rendered.",
  },
  "export class": {
    sv: "Här skapar jag komponentklassen som templaten läser från.",
    en: "Here I define the component class that the template reads from.",
    practiceSv: "Definierar komponentklassen som templaten läser från.",
    practiceEn: "Defines the component class that the template binds to.",
  },
  "data()": {
    sv: "Här lägger jag datan som Vue-templaten ska kunna reagera på.",
    en: "Here I store the reactive data that the Vue template binds to.",
    practiceSv: "Definierar den reaktiva data som Vue-templaten binder till.",
    practiceEn: "Defines the reactive data bound to the Vue template.",
  },
  "computed:": {
    sv: "Här samlar jag värden som räknas fram från befintlig data.",
    en: "Here I gather computed values derived from existing data.",
    practiceSv: "Samlar härledda värden som beräknas från befintlig data.",
    practiceEn: "Defines computed values derived from existing reactive data.",
  },
  "methods:": {
    sv: "Här samlar jag funktioner som användaren kan trigga från vyn.",
    en: "Here I gather functions that the user can trigger from the view.",
    practiceSv: "Samlar funktioner som kan triggas från vyn.",
    practiceEn: "Defines handler methods triggered from the view.",
  },
  "get ": {
    sv: "Här räknar jag fram ett värde som templaten kan läsa.",
    en: "Here I calculate a value that the template can read.",
    practiceSv: "Beräknar ett härlett värde som templaten kan läsa.",
    practiceEn: "Computes a derived value readable by the template.",
  },
  querySelector: {
    sv: "Här hämtar jag elementet som JavaScript-koden ska uppdatera.",
    en: "Here I query the DOM element that JavaScript will update.",
    practiceSv: "Hämtar DOM-elementet som JavaScript-koden uppdaterar.",
    practiceEn: "Queries the DOM element updated by JavaScript.",
  },
  initialData: {
    sv: "Här börjar jag med data som koden kan rendera eller bearbeta.",
    en: "Here I initialize data for the code to render or process.",
    practiceSv: "Definierar startdata som koden renderar eller bearbetar.",
    practiceEn: "Initializes baseline data to render or process.",
  },
  letVar: {
    sv: "Här sparar jag ett värde som kan ändras när användaren gör något.",
    en: "Here I store a mutable value that updates on user action.",
    practiceSv: "Lagrar ett föränderligt värde som uppdateras vid användarinteraktion.",
    practiceEn: "Stores a mutable value updated by user actions.",
  },
  templateData: {
    sv: "Här sparar jag data som templaten eller funktionen använder.",
    en: "Here I store data consumed by the template or function.",
    practiceSv: "Lagrar data som används av templaten eller funktionen.",
    practiceEn: "Stores data consumed by the template or function.",
  },
  errorState: {
    sv: "Här sparar jag fel så användaren kan få tydlig feedback.",
    en: "Here I track errors so the user receives clear feedback.",
    practiceSv: "Sparar felmeddelanden i state för tydlig användarfeedback.",
    practiceEn: "Tracks error messages in state to provide clear feedback.",
  },
  loadingState: {
    sv: "Här sparar jag om något pågår så UI:t kan visa rätt läge.",
    en: "Here I track pending operations so the UI shows the right state.",
    practiceSv: "Håller reda på om ett anrop pågår så UI:t visar rätt laddningsläge.",
    practiceEn: "Tracks pending operations so the UI renders the appropriate loading state.",
  },
  searchState: {
    sv: "Här behöver jag komma ihåg vad användaren söker på.",
    en: "Here I track the active search query entered by the user.",
    practiceSv: "Sparar sökvärdet i state.",
    practiceEn: "Stores the active search query in state.",
  },
  activeState: {
    sv: "Här sparar jag vilket val som är aktivt just nu.",
    en: "Here I track which option or tab is currently selected.",
    practiceSv: "Sparar vilket alternativ eller vilken flik som är aktiv.",
    practiceEn: "Tracks which option or tab is currently active.",
  },
  formState: {
    sv: "Här sparar jag det användaren skriver i formuläret.",
    en: "Here I store user input from the form fields.",
    practiceSv: "Sparar värdena från formulärfälten i state.",
    practiceEn: "Stores form field input values in state.",
  },
  genericState: {
    sv: "Här sparar jag ett värde som användaren kan påverka.",
    en: "Here I store state that updates based on user interaction.",
    practiceSv: "Sparar state som uppdateras utifrån användarinteraktion.",
    practiceEn: "Stores component state updated by user interaction.",
  },
  useEffect: {
    sv: "Här kör jag sid-effekten när komponenten behöver synka med något utanför renderingen.",
    en: "Here I execute the side effect to synchronize outside rendering.",
    practiceSv: "Kör sidoeffekten för att synkronisera med externa system utanför renderingen.",
    practiceEn: "Executes a side effect to synchronize with external systems outside rendering.",
  },
  addEventListener: {
    sv: "Här kopplar jag användarens action till funktionen som uppdaterar datan.",
    en: "Here I attach the user action to the function updating data.",
    practiceSv: "Kopplar användarens händelse till funktionen som uppdaterar datan.",
    practiceEn: "Attaches the user event to the handler that updates state or DOM.",
  },
  asyncFunction: {
    sv: "Den här funktionen får vara async eftersom den väntar på ett svar.",
    en: "This function is marked async because it awaits a response.",
    practiceSv: "Markerad som async eftersom funktionen inväntar ett asynkront svar.",
    practiceEn: "Marked async because the function awaits an asynchronous response.",
  },
  helperFunction: {
    sv: "Jag samlar den här logiken i en funktion så renderingen blir lättare att följa.",
    en: "I extract this logic into a helper function for readability.",
    practiceSv: "Samlar logiken i en separat hjälpfunktion för bättre läsbarhet.",
    practiceEn: "Encapsulates logic in a helper function to keep rendering readable.",
  },
  fetch: {
    sv: "Här gör jag själva API-anropet.",
    en: "Here I make the actual API request.",
    practiceSv: "Utför själva API-anropet.",
    practiceEn: "Performs the API request.",
  },
  filter: {
    sv: "Här filtrerar jag fram det som faktiskt ska visas.",
    en: "Here I filter out the items that should actually be displayed.",
    practiceSv: "Filtrerar fram de objekt som ska visas.",
    practiceEn: "Filters the collection to items that should be displayed.",
  },
  map: {
    sv: "Här går jag igenom listan och renderar en rad för varje item.",
    en: "Here I iterate over the array and render a row for each item.",
    practiceSv: "Itererar över listan och renderar en rad för varje objekt.",
    practiceEn: "Iterates over the array and renders an element for each item.",
  },
  reduce: {
    sv: "Här räknar jag fram ett värde från hela listan.",
    en: "Here I aggregate a calculated value from the entire array.",
    practiceSv: "Beräknar ett sammanslaget värde från hela listan.",
    practiceEn: "Aggregates a single derived value from the array.",
  },
  ifStatement: {
    sv: "Här fångar jag ett särskilt fall innan resten av koden körs.",
    en: "Here I handle an edge case before the rest of the code executes.",
    practiceSv: "Hanterar ett specialfall innan resten av koden körs.",
    practiceEn: "Handles a guard condition or edge case before continuing.",
  },
  returnJsx: {
    sv: "Här returnerar jag det som ska visas på sidan.",
    en: "Here I return what should be rendered on the page.",
    practiceSv: "Returnerar den markup som ska renderas på sidan.",
    practiceEn: "Returns the markup to be rendered on the page.",
  },
  returnData: {
    sv: "Här returnerar jag datan som vyn ska kunna använda.",
    en: "Here I return the data available to the view template.",
    practiceSv: "Returnerar datan som exponeras för vyn.",
    practiceEn: "Returns the data exposed to the view template.",
  },
  returnGeneric: {
    sv: "Här skickar jag tillbaka resultatet från funktionen.",
    en: "Here I return the computed result from the function.",
    practiceSv: "Returnerar det beräknade resultatet från funktionen.",
    practiceEn: "Returns the computed result from the function.",
  },
  formTag: {
    sv: "Här fångar jag formulärets submit så jag kan validera först.",
    en: "Here I intercept form submission to perform validation first.",
    practiceSv: "Fångar formulärets submit-händelse för validering innan vidare hantering.",
    practiceEn: "Intercepts form submission to run validation first.",
  },
  sectionTag: {
    sv: "Här grupperar jag innehållet som hör ihop i vyn.",
    en: "Here I group related elements together in the view.",
    practiceSv: "Grupperar relaterat innehåll i vyn.",
    practiceEn: "Groups related elements together in the view.",
  },
  articleTag: {
    sv: "Här renderar jag ett item från listan.",
    en: "Here I render an item from the list.",
    practiceSv: "Renderar ett enskilt objekt från listan.",
    practiceEn: "Renders an individual item from the list.",
  },
  vForTag: {
    sv: "Här renderar jag en rad för varje item i listan.",
    en: "Here I render a row for each item in the list.",
    practiceSv: "Renderar en rad för varje objekt i listan.",
    practiceEn: "Renders a row for each item in the list.",
  },
  vIfTag: {
    sv: "Här visar jag innehållet bara när villkoret stämmer.",
    en: "Here I render content conditionally when the predicate holds.",
    practiceSv: "Visar innehållet villkorligt endast när uttrycket är sant.",
    practiceEn: "Conditionally renders content only when the condition holds.",
  },
  inputTag: {
    sv: "Här kopplar jag inputfältet till state.",
    en: "Here I bind the input field to component state.",
    practiceSv: "Binder inputfältet till komponentens state.",
    practiceEn: "Binds the input field to component state.",
  },
  selectTag: {
    sv: "Här låter jag användaren välja ett alternativ.",
    en: "Here I allow the user to select an option.",
    practiceSv: "Låter användaren välja ett alternativ från listan.",
    practiceEn: "Provides a dropdown control for selecting an option.",
  },
  buttonTag: {
    sv: "Här låter jag användaren trigga funktionen.",
    en: "Here I allow the user to trigger the action.",
    practiceSv: "Triggar åtgärden vid klick.",
    practiceEn: "Triggers the associated action on click.",
  },
};

export function getLineComment(trimmed, language = "sv", mode = "interview") {
  if (
    trimmed === "" ||
    trimmed === "};" ||
    trimmed === "}," ||
    trimmed === "}" ||
    trimmed === ");" ||
    trimmed === "</template>"
  ) {
    return "";
  }

  const isPractice = mode === "practice";
  const lang = isPractice
    ? language === "en"
      ? "practiceEn"
      : "practiceSv"
    : language === "en"
      ? "en"
      : "sv";

  if (trimmed.startsWith("import ")) return lineCommentsMap["import "][lang];
  if (trimmed.startsWith("export default")) return lineCommentsMap["export default"][lang];
  if (trimmed.startsWith("export class")) return lineCommentsMap["export class"][lang];
  if (trimmed.startsWith("data()")) return lineCommentsMap["data()"][lang];
  if (trimmed.startsWith("computed:")) return lineCommentsMap["computed:"][lang];
  if (trimmed.startsWith("methods:")) return lineCommentsMap["methods:"][lang];
  if (trimmed.startsWith("get ")) return lineCommentsMap["get "][lang];

  if (trimmed.startsWith("const [")) {
    const stateName = trimmed.match(/const \[([^,\]]+)/)?.[1]?.toLowerCase() || "";

    if (stateName.includes("error")) {
      return lineCommentsMap.errorState[lang];
    }
    if (stateName.includes("loading") || stateName.includes("submitting")) {
      return lineCommentsMap.loadingState[lang];
    }
    if (stateName.includes("search")) {
      return lineCommentsMap.searchState[lang];
    }
    if (stateName.includes("selected") || stateName.includes("active")) {
      return lineCommentsMap.activeState[lang];
    }
    if (
      stateName.includes("form") ||
      stateName.includes("name") ||
      stateName.includes("email") ||
      stateName.includes("password")
    ) {
      return lineCommentsMap.formState[lang];
    }

    return lineCommentsMap.genericState[lang];
  }

  if (trimmed.startsWith("const ") && trimmed.includes("querySelector")) {
    return lineCommentsMap.querySelector[lang];
  }

  if (trimmed.startsWith("const ") && trimmed.includes("[")) {
    return lineCommentsMap.initialData[lang];
  }

  if (trimmed.startsWith("let ")) {
    return lineCommentsMap.letVar[lang];
  }

  if (/^\w+\s*=/.test(trimmed)) {
    return lineCommentsMap.templateData[lang];
  }

  if (trimmed.startsWith("useEffect(")) return lineCommentsMap.useEffect[lang];
  if (trimmed.includes("addEventListener")) return lineCommentsMap.addEventListener[lang];
  if (trimmed.startsWith("async function")) return lineCommentsMap.asyncFunction[lang];
  if (trimmed.startsWith("function ")) return lineCommentsMap.helperFunction[lang];
  if (trimmed.startsWith("fetch(") || trimmed.includes(" fetch(")) return lineCommentsMap.fetch[lang];
  if (trimmed.includes(".filter(")) return lineCommentsMap.filter[lang];
  if (trimmed.includes(".map(")) return lineCommentsMap.map[lang];
  if (trimmed.includes(".reduce(")) return lineCommentsMap.reduce[lang];
  if (trimmed.startsWith("if (")) return lineCommentsMap.ifStatement[lang];
  if (trimmed.startsWith("return (")) return lineCommentsMap.returnJsx[lang];
  if (trimmed.startsWith("return {")) return lineCommentsMap.returnData[lang];
  if (trimmed.startsWith("return ")) return lineCommentsMap.returnGeneric[lang];
  if (trimmed.startsWith("<form")) return lineCommentsMap.formTag[lang];
  if (trimmed.startsWith("<section")) return lineCommentsMap.sectionTag[lang];
  if (trimmed.startsWith("<article")) return lineCommentsMap.articleTag[lang];
  if (trimmed.includes("v-for") || trimmed.includes("*ngFor")) return lineCommentsMap.vForTag[lang];
  if (trimmed.includes("v-if") || trimmed.includes("*ngIf")) return lineCommentsMap.vIfTag[lang];
  if (trimmed.startsWith("<input")) return lineCommentsMap.inputTag[lang];
  if (trimmed.startsWith("<select")) return lineCommentsMap.selectTag[lang];
  if (trimmed.startsWith("<button")) return lineCommentsMap.buttonTag[lang];

  return "";
}

export function isImportantCommentTarget(trimmed) {
  return (
    trimmed.startsWith("import ") ||
    trimmed.startsWith("const [") ||
    trimmed.startsWith("const ") ||
    trimmed.startsWith("let ") ||
    /^\w+\s*=/.test(trimmed) ||
    trimmed.startsWith("function ") ||
    trimmed.startsWith("async function") ||
    trimmed.startsWith("export default") ||
    trimmed.startsWith("export class") ||
    trimmed.startsWith("data()") ||
    trimmed.startsWith("computed:") ||
    trimmed.startsWith("methods:") ||
    trimmed.startsWith("get ") ||
    trimmed.startsWith("if (") ||
    trimmed.startsWith("return (") ||
    trimmed.startsWith("return ") ||
    trimmed.startsWith("<input") ||
    trimmed.startsWith("<button") ||
    trimmed.startsWith("<form") ||
    trimmed.startsWith("<section") ||
    trimmed.startsWith("<article") ||
    trimmed.includes(".map(") ||
    trimmed.includes(".filter(") ||
    trimmed.includes(".reduce(") ||
    trimmed.includes("v-for") ||
    trimmed.includes("*ngFor")
  );
}

export function addLineComments(code, options = {}) {
  const lines = code.split("\n");
  const commentedLines = [];
  let skippedFirstComment = false;
  let currentFileType = "";
  let insideTemplate = false;
  const language = options.language || "sv";
  const mode = options.mode === "practice" ? "practice" : "interview";

  lines.forEach((line) => {
    const trimmed = line.trim();
    const fileHeader = trimmed.match(
      /^\/\/\s+.+\.(js|jsx|ts|tsx|html|css|vue)$/,
    );

    if (fileHeader) {
      currentFileType = fileHeader[1];
      insideTemplate = false;
      commentedLines.push(line);
      return;
    }

    if (trimmed === "<template>") {
      insideTemplate = true;
    }

    if (trimmed === "</template>") {
      insideTemplate = false;
    }

    const previousLine = commentedLines.at(-1)?.trim() || "";
    const alreadyCommented =
      previousLine.startsWith("//") ||
      previousLine.startsWith("{/*") ||
      previousLine.startsWith("<!--") ||
      previousLine.startsWith("/*");
    let comment = alreadyCommented ? "" : getLineComment(trimmed, language, mode);

    if (options.light && !isImportantCommentTarget(trimmed)) {
      comment = "";
    }

    if (comment && options.skipFirstComment && !skippedFirstComment) {
      comment = "";
      skippedFirstComment = true;
    }

    if (comment) {
      const indent = line.match(/^\s*/)[0];
      const isHtmlContext =
        currentFileType === "html" ||
        insideTemplate ||
        trimmed.startsWith("<template") ||
        trimmed.startsWith("</template");
      const isCssContext = currentFileType === "css";
      const isJsxLine =
        trimmed.startsWith("<") ||
        trimmed.startsWith("{") ||
        trimmed.startsWith("}");

      if (isCssContext) {
        commentedLines.push(`${indent}/* ${comment} */`);
      } else if (isHtmlContext) {
        commentedLines.push(`${indent}<!-- ${comment} -->`);
      } else {
        commentedLines.push(
          isJsxLine ? `${indent}{/* ${comment} */}` : `${indent}// ${comment}`,
        );
      }
    }

    let lineToPush = line;
    if (language === "en" && hardcodedChallengeCommentsMap[trimmed]) {
      const indent = line.match(/^\s*/)[0];
      lineToPush = `${indent}${hardcodedChallengeCommentsMap[trimmed]}`;
    }

    if (mode === "practice") {
      lineToPush = toPracticeCodeComment(lineToPush, language);
    }

    commentedLines.push(lineToPush);
  });

  return commentedLines.join("\n");
}

export function withInterviewComment(thought, code, featureLabel, options = {}) {
  const language = options.language || "sv";
  const mode = options.mode === "practice" ? "practice" : "interview";
  const formattedThought =
    mode === "practice" ? toPracticeText(thought, language) : thought;
  const intro = featureLabel
    ? `// ${featureLabel}: ${formattedThought}`
    : `// ${formattedThought}`;

  return `${intro}
${addLineComments(code, {
  skipFirstComment: true,
  light: options.autoLineComments === false,
  language,
  mode,
})}`;
}

export function createFeatureFollowUps(
  features,
  language = "sv",
  mode = "interview",
) {
  const isEn = language === "en";
  const isPractice = mode === "practice";
  return features.map((feature) => ({
    featureIds: [feature.id],
    question: isPractice
      ? isEn
        ? `Key considerations when implementing ${feature.label}`
        : `Vad är viktigast att tänka på kring ${feature.label}?`
      : isEn
        ? `What is most important to consider when adding ${feature.label}?`
        : `Vad är viktigast att tänka på när du lägger till ${feature.label}?`,
    answer: isPractice
      ? isEn
        ? "Satisfies the new requirement without regressing existing functionality, keeping state, handlers, and rendering cleanly decoupled."
        : "Kravet läggs till utan att bryta befintlig funktionalitet, med state, handlers och rendering tydligt separerade."
      : isEn
        ? "I want to satisfy the new requirement without regressing existing functionality, keeping state, handlers, and rendering cleanly decoupled."
        : "Jag vill lägga till kravet utan att ta bort tidigare funktionalitet, och hålla state, handlers och rendering tydligt separerade.",
  }));
}

export function splitBaseCodeSections(code) {
  return code
    .trimEnd()
    .split(/\n\s*\n/)
    .filter((sectionCode) => sectionCode.trim())
    .map((sectionCode, index) => ({
      id: `base-${index}`,
      code: `${sectionCode}\n\n`,
    }));
}

export function splitFeatureCodeSections(feature, code) {
  return code
    .trimEnd()
    .split(/\n\s*\n/)
    .filter((sectionCode) => sectionCode.trim())
    .map((sectionCode, index) => ({
      id: `${feature.id}-${index}`,
      feature: feature.colorClass,
      code: `${sectionCode}\n\n`,
    }));
}

export function hasUiMarkup(code) {
  return /<\w|<\/\w|<template>|<!--|\*ngFor|\*ngIf|v-for|v-if|@\w+=|\(click\)=/.test(
    code,
  );
}

export function hasSetupCode(code) {
  return /import\s|const\s+\[|useEffect|useState|function\s+\w+|const\s+\w+\s*=|let\s+\w+\s*=|data\(\)|computed:|methods:|get\s+\w+\(|new FormGroup/.test(
    code,
  );
}

export function getBaseRenderIndex(baseSections) {
  const renderIndex = baseSections.findIndex((section) =>
    hasUiMarkup(section.code),
  );

  if (renderIndex !== -1) return renderIndex;

  return baseSections.findIndex((section) =>
    /return\s+\(|render\(|innerHTML|addEventListener/.test(section.code),
  );
}

export function arrangeSnippetSections(baseSections, featureSections) {
  const importSections = featureSections.filter((section) =>
    section.code.trimStart().startsWith("import "),
  );
  const setupSections = featureSections.filter(
    (section) =>
      !importSections.includes(section) &&
      hasSetupCode(section.code) &&
      !hasUiMarkup(section.code),
  );
  const uiSections = featureSections.filter(
    (section) =>
      !importSections.includes(section) && !setupSections.includes(section),
  );
  const renderIndex = getBaseRenderIndex(baseSections);

  if (renderIndex === -1) {
    return [...importSections, ...baseSections, ...setupSections, ...uiSections];
  }

  return [
    ...importSections,
    ...baseSections.slice(0, renderIndex),
    ...setupSections,
    ...baseSections.slice(renderIndex),
    ...uiSections,
  ];
}

export function createSnippetChallenge({
  id,
  title,
  estimatedTime,
  interviewPrompt,
  currentGoal,
  baseWhatToSay,
  baseCode,
  features,
  baseFollowUpQuestions = [],
  followUpQuestions = [],
  autoLineComments = true,
}) {
  return {
    id,
    title,
    difficulty: "Junior",
    estimatedTime,
    interviewPrompt,
    currentGoal,
    baseWhatToSay,
    baseFollowUpQuestions: [...commonSnippetFollowUps, ...baseFollowUpQuestions],
    followUpQuestions: [
      ...followUpQuestions,
      ...createFeatureFollowUps(features),
    ],
    features,
    getCodeSections(selected, options = {}) {
      const language =
        typeof options === "string" ? options : options?.language || "sv";
      const mode =
        typeof options === "object" && options?.mode === "practice"
          ? "practice"
          : "interview";
      const challengeI18n = challengeInterviewTranslations[id];
      const thought =
        (language === "en" && challengeI18n?.baseWhatToSay?.en) || baseWhatToSay;

      const baseCodeWithComments = withInterviewComment(
        thought,
        baseCode,
        undefined,
        {
          autoLineComments,
          language,
          mode,
        },
      );

      const baseSections = splitBaseCodeSections(baseCodeWithComments);
      const featureSections = features
        .filter((feature) => selected.includes(feature.id))
        .flatMap((feature) => {
          const featureI18n = challengeI18n?.features?.find(
            (f) => f.id === feature.id,
          );
          const featureLabel =
            (language === "en" && featureI18n?.label?.en) || feature.label;
          const featureThought =
            (language === "en" && featureI18n?.whatToSay?.en) ||
            feature.getWhatToSay(
              selected.filter((featureId) => featureId !== feature.id),
            );

          return splitFeatureCodeSections(
            feature,
            withInterviewComment(
              featureThought,
              typeof feature.code === "function"
                ? feature.code(selected)
                : feature.code,
              featureLabel,
              { autoLineComments, language, mode },
            ),
          );
        });

      return arrangeSnippetSections(baseSections, featureSections);
    },
  };
}
