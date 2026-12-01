const FILE_HEADER_RE =
  /^\/\/\s+.+\.(js|jsx|ts|tsx|html|css|scss|vue|json|mjs|cjs)$/i;

const EN_CODE_TOKEN_RE =
  /^[a-z]+[A-Z]|^[a-z]+-[a-z]|^[a-z]+\.[a-z]|^[*@#]/;

const EN_IRREGULAR_3RD = {
  be: "is",
  have: "has",
  do: "does",
  go: "goes",
};

const EN_MODALS = new Set([
  "can",
  "could",
  "may",
  "might",
  "must",
  "shall",
  "should",
  "will",
  "would",
]);

const EN_CONJUGATABLE_VERBS = new Set([
  "add",
  "aggregate",
  "align",
  "allow",
  "append",
  "apply",
  "arrange",
  "assign",
  "associate",
  "attach",
  "authenticate",
  "author",
  "bail",
  "begin",
  "bind",
  "block",
  "build",
  "calculate",
  "call",
  "capture",
  "catch",
  "centralize",
  "check",
  "clear",
  "close",
  "communicate",
  "compare",
  "compute",
  "configure",
  "connect",
  "consider",
  "construct",
  "consume",
  "count",
  "create",
  "decouple",
  "decrease",
  "decrement",
  "defer",
  "define",
  "delay",
  "demonstrate",
  "derive",
  "describe",
  "determine",
  "dismiss",
  "dispatch",
  "display",
  "divide",
  "encapsulate",
  "enforce",
  "evaluate",
  "execute",
  "exit",
  "expose",
  "extract",
  "fall",
  "fetch",
  "filter",
  "find",
  "flip",
  "focus",
  "format",
  "gather",
  "generate",
  "give",
  "group",
  "halt",
  "handle",
  "hold",
  "implement",
  "import",
  "include",
  "increment",
  "indicate",
  "initialize",
  "inspect",
  "intercept",
  "introduce",
  "isolate",
  "iterate",
  "keep",
  "let",
  "listen",
  "load",
  "locate",
  "log",
  "loop",
  "maintain",
  "make",
  "map",
  "mark",
  "match",
  "modify",
  "multiply",
  "navigate",
  "open",
  "output",
  "paginate",
  "parse",
  "partition",
  "pass",
  "patch",
  "persist",
  "place",
  "present",
  "preserve",
  "prevent",
  "protect",
  "provide",
  "prune",
  "push",
  "query",
  "read",
  "record",
  "remove",
  "render",
  "replace",
  "request",
  "reset",
  "restore",
  "restrict",
  "retain",
  "retrieve",
  "return",
  "run",
  "save",
  "schedule",
  "seed",
  "select",
  "send",
  "separate",
  "set",
  "show",
  "slice",
  "sort",
  "specify",
  "split",
  "stack",
  "start",
  "store",
  "structure",
  "style",
  "submit",
  "sum",
  "support",
  "sync",
  "synchronize",
  "target",
  "toggle",
  "tokenize",
  "track",
  "transform",
  "treat",
  "trigger",
  "update",
  "use",
  "utilize",
  "validate",
  "verify",
  "wire",
  "wrap",
  "write",
]);

const EN_ADVERBS =
  "(?:only|also|visually|clearly|automatically|directly|exclusively|immediately|dynamically|safely|cleanly|explicitly|concisely|simply|just|immutably)";

function toThirdPersonEn(verb) {
  if (!verb) return verb;
  const lower = verb.toLowerCase();
  if (EN_MODALS.has(lower)) return verb;
  if (EN_IRREGULAR_3RD[lower]) return EN_IRREGULAR_3RD[lower];
  if (/[^aeiou]y$/i.test(verb)) return `${verb.slice(0, -1)}ies`;
  if (/(?:s|sh|ch|x|z|o)$/i.test(verb)) return `${verb}es`;
  return `${verb}s`;
}

function capitalizeStart(text) {
  if (!text) return text;
  const trimmed = text.trimStart();
  if (!trimmed) return text;
  const firstToken = trimmed.split(/\s+/)[0];
  if (EN_CODE_TOKEN_RE.test(firstToken)) {
    return trimmed;
  }
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function splitLabelPrefix(text) {
  const match = text.match(/^([A-Za-zÅÄÖåäö0-9_/\- ]{1,22}:\s+)(.+)$/);
  if (!match) return { label: "", body: text };
  const label = match[1];
  const body = match[2];
  if (label.trim().split(/\s+/).length > 3) {
    return { label: "", body: text };
  }
  return { label, body };
}

function splitSentences(text) {
  return text.split(/(?<=[.!?])\s+(?=[A-ZÅÄÖ*])/);
}

function conjugateCompoundAndEn(sentence) {
  return sentence.replace(
    /\band\s+([a-z]+)\b(?=\s+(?:a|an|the|each|every|all|any|both|it|them|this|that|its|their|only|back|out|into|on|in|to|from|with|by|over|through|for|up|down|off|status|state|count|search|query|data|error|loading|value|values|input|inputs|item|items|list|row|rows|field|fields|form|modal|menu|cart|page|todo|todos|user|users|product|products|messages|controls|elements|results|suggestions|validation|feedback|handlers|actions|rendering|output|existing|previous|matching|selected|active|completed|remaining|new|filtered|sorted|original|current|target|empty|blank|clear|distinct|inline|CSS|DOM|JSX|JSON|API|HTML|localStorage|prefers|Math|Array|setTimeout|select))/gi,
    (full, verb, offset, str) => {
      const lower = verb.toLowerCase();
      if (!EN_CONJUGATABLE_VERBS.has(lower)) return full;
      const before = str.slice(Math.max(0, offset - 35), offset);
      const modalOrToMatch = before.match(
        /\b(to|can|could|will|would|should|must|may|might|does not|doesn't|cannot|can't)\s+([a-z]+)(?:\s+\S+){0,2}\s*$/i,
      );
      if (modalOrToMatch) {
        const marker = modalOrToMatch[1].toLowerCase();
        const precedingWord = modalOrToMatch[2].toLowerCase();
        if (marker !== "to" || EN_CONJUGATABLE_VERBS.has(precedingWord)) {
          return full;
        }
      }
      if (/\blet\s+\S+\s+[a-z]+(?:\s+\S+){0,2}\s*$/i.test(before)) {
        return full;
      }
      return `and ${toThirdPersonEn(lower)}`;
    },
  );
}

function transformSentenceEn(rawSentence) {
  let s = rawSentence.trim();
  if (!s) return "";

  s = s.replace(/^(?:Okay|Ok|Alright|Well|Now|So),?\s+/i, "");
  s = s.replace(
    /^(?:In an interview|During an interview|In a technical interview),?\s+/i,
    "",
  );
  s = s.replace(
    /\s+(?:during|in|for)\s+(?:the|an)\s+interview\b/gi,
    "",
  );

  s = s.replace(/^Here\s+(?:is|are|sits)\s+/i, "");
  s = s.replace(
    /^Here\s+(?=(?:the|a|an|this|that|each|every|JavaScript|user|todos|products|items|count|total)\b)/i,
    "",
  );
  s = s.replace(/^Here\s+(?=I(?:'ll|'m|'d)?\b)/i, "");

  s = s.replace(/\bwhen I want manual index control\b/gi, "when manual index control is needed");
  s = s.replace(/\btells me\b/gi, "determines");
  s = s.replace(/\ballows me to\b/gi, "makes it possible to");
  s = s.replace(/\blets me\b/gi, "makes it possible to");
  s = s.replace(/\bgives me\b/gi, "provides");

  if (/^(?:I would|I'd)\s+[a-z]+\b/i.test(s)) {
    s = s.replace(/^(?:I would|I'd)\s+/i, "");
    return capitalizeStart(s);
  }

  let convertedLeadingVerb = false;

  if (/^(?:I'll|I)\s+need\s+to\s+remember\s+/i.test(s)) {
    s = s.replace(/^(?:I'll|I)\s+need\s+to\s+remember\s+/i, "tracks ");
    convertedLeadingVerb = true;
  } else if (/^(?:I'll|I)\s+(?:need|want)\s+to\s+([a-z]+)\b/i.test(s)) {
    s = s.replace(
      /^(?:I'll|I)\s+(?:need|want)\s+to\s+([a-z]+)\b/i,
      (_, verb) => toThirdPersonEn(verb),
    );
    convertedLeadingVerb = true;
  } else if (/^(?:I'll|I)\s+need\s+/i.test(s)) {
    s = s.replace(/^(?:I'll|I)\s+need\s+/i, "uses ");
    convertedLeadingVerb = true;
  } else if (/^(?:I'll|I)\s+(?:must|can)\s+([a-z]+)\b/i.test(s)) {
    s = s.replace(
      /^(?:I'll|I)\s+(?:must|can)\s+([a-z]+)\b/i,
      (_, verb) => toThirdPersonEn(verb),
    );
    convertedLeadingVerb = true;
  } else if (
    new RegExp(`^(?:I'll|I)\\s+(${EN_ADVERBS})\\s+([a-z]+)\\b`, "i").test(s)
  ) {
    s = s.replace(
      new RegExp(`^(?:I'll|I)\\s+(${EN_ADVERBS})\\s+([a-z]+)\\b`, "i"),
      (_, adv, verb) => `${adv} ${toThirdPersonEn(verb)}`,
    );
    convertedLeadingVerb = true;
  } else if (/^(?:I'll|I)\s+([a-z]+)\b/i.test(s)) {
    s = s.replace(/^(?:I'll|I)\s+([a-z]+)\b/i, (_, verb) =>
      toThirdPersonEn(verb),
    );
    convertedLeadingVerb = true;
  }

  s = s.replace(
    /^(First|Then|Next|Finally|In JSX),?\s+I(?:'ll)?\s+([a-z]+)\b/i,
    (_, lead, verb) => {
      convertedLeadingVerb = true;
      return `${lead}, it ${toThirdPersonEn(verb)}`;
    },
  );

  s = s.replace(/,\s*I\s+can\s+([a-z]+)\b/gi, (_, verb) => `, it is possible to ${verb}`);

  s = s.replace(
    /(,\s*|\bso\s+|\band\s+)I(?:'ll)?\s+([a-z]+)\b/gi,
    (_, sep, verb) => `${sep}it ${toThirdPersonEn(verb)}`,
  );

  s = s.replace(
    /\bI(?:'ll)?\s+([a-z]+)\b/g,
    (_, verb) => `it ${toThirdPersonEn(verb)}`,
  );

  if (convertedLeadingVerb) {
    s = conjugateCompoundAndEn(s);
  }

  s = s.replace(/\s{2,}/g, " ").replace(/\s+([,;!?]|\.(?=\s|$))/g, "$1").trim();
  s = s.replace(/^(?:Starts|Begins)\s+with\s+a\s+concise\s+/i, "Defines a concise ");
  s = s.replace(/^(?:Starts|Begins)\s+with\s+a\s+standard\s+/i, "Defines a standard ");
  s = s.replace(/^(?:Starts|Begins)\s+with\s+sample\s+/i, "Defines sample ");
  s = s.replace(/^(?:Starts|Begins)\s+with\s+static\s+/i, "Defines static ");
  s = s.replace(/^(?:Starts|Begins)\s+with\s+/i, "Defines ");
  s = s.replace(/^Wants\s+to\s+/i, "Intended to ");
  s = s.replace(/\band let\s+(v-for|React|Vue|Angular)\b/gi, "and lets $1");
  s = s.replace(/\bdoes not feel cramped\b/gi, "maintains balanced visual spacing");
  s = s.replace(/\blets you\b/gi, "makes it possible to");

  return capitalizeStart(s);
}

function transformSentenceSv(rawSentence) {
  let s = rawSentence.trim();
  if (!s) return "";

  s = s.replace(/^(?:Okej|Ok|Alltså|Bra),?\s+/i, "");
  s = s.replace(/^(?:I en intervju|Under intervjun|I intervjun),?\s+/i, "");
  s = s.replace(
    /\s+(?:under|i)\s+(?:den här\s+)?intervjun\b/gi,
    "",
  );
  s = s.replace(/\s+för intervjuaren\b/gi, "");

  s = s.replace(
    /^Klickar jag på samma fråga stänger jag den, annars öppnar jag den nya\.?$/i,
    "Ett klick på samma fråga stänger den, annars öppnas den nya.",
  );
  s = s.replace(
    /^Finns produkten redan ökar jag\s+/i,
    "Om produkten redan finns ökas ",
  );
  s = s.replace(
    /^Om inputen är tom vill jag inte skapa en tom rad\.?$/i,
    "Om inputen är tom skapas ingen tom rad.",
  );
  s = s.replace(
    /^Om inga fel finns markerar jag\s+/i,
    "Om inga fel finns markeras ",
  );
  s = s.replace(
    /^Om cart är tom säger jag det direkt\.?$/i,
    "Om cart är tom visas det direkt.",
  );
  s = s.replace(
    /^Om\s+(.+?)\s+visar jag\s+/i,
    "Om $1 visas ",
  );
  s = s.replace(
    /^Om\s+(.+?)\s+stänger jag\s+/i,
    "Om $1 stängs ",
  );
  s = s.replace(
    /^Om\s+(.+?)\s+läser jag\s+(.+?)\s+och visar\s+/i,
    "Om $1 läses $2 och visas ",
  );
  s = s.replace(
    /^När storleken ändras börjar jag om på första sidan\.?$/i,
    "När storleken ändras återställs sidan till första sidan.",
  );
  s = s.replace(
    /^När jag minskar värdet använder jag\s+/i,
    "Vid minskning av värdet används ",
  );
  s = s.replace(
    /^När jag skapar toasten kan jag samtidigt starta\s+/i,
    "När toasten skapas startas samtidigt ",
  );
  s = s.replace(
    /^Innan jag ökar step kontrollerar jag\s+/i,
    "Innan step ökas kontrolleras ",
  );
  s = s.replace(
    /^Med ett enda activeId i state får jag\s+/i,
    "Med ett enda activeId i state blir ",
  );
  s = s.replace(
    /^Efter att DELETE lyckas filtrerar jag bort\s+/i,
    "Efter att DELETE lyckas filtreras ",
  );
  s = s.replace(
    /^I JSX lägger jag ett inputfält och mappar över\s+/i,
    "I JSX läggs ett inputfält till och komponenten mappar över ",
  );
  s = s.replace(
    /^(Först|Sedan)\s+kollar jag om\s+/i,
    "$1 kontrolleras om ",
  );
  s = s.replace(
    /^Då vet jag exakt\s+/i,
    "Det avgör exakt ",
  );
  s = s.replace(
    /^Totalen kan jag räkna ut\s+/i,
    "Totalen kan räknas ut ",
  );
  s = s.replace(
    /^Jag vill lägga till kravet\s+/i,
    "Målet är att lägga till kravet ",
  );
  s = s.replace(
    /^Jag tänker på\s+/i,
    "Viktiga fall att hantera är ",
  );
  s = s.replace(
    /^Jag skulle\s+(\S+)\s+/i,
    (_, inf) => `${inf} `,
  );

  s = s.replace(/^Här\s+(?:har jag|är|finns)\s+/i, "");

  s = s.replace(
    /^(?:(?:Här|Då|Nu)\s+behöver jag|Jag behöver)\s+komma ihåg\s+/i,
    "sparar ",
  );
  s = s.replace(
    /^(?:(?:Här|Då|Nu)\s+behöver jag|Jag behöver)\s+hålla reda på\s+/i,
    "håller reda på ",
  );
  s = s.replace(
    /^(?:(?:Här|Då|Nu)\s+behöver jag|Jag behöver)\s+spara\s+/i,
    "sparar ",
  );
  s = s.replace(
    /^(?:(?:Här|Då|Nu)\s+behöver jag|Jag behöver)\s+provide:a\s+/i,
    "exponerar ",
  );
  s = s.replace(
    /^(?:(?:Här|Då|Nu)\s+behöver jag|Jag behöver)\s+/i,
    "använder ",
  );

  s = s.replace(/^(?:(?:Här|Då|Nu)\s+kan jag|Jag kan)\s+/i, "det går att ");

  s = s.replace(/^Här\s+ser jag om\s+/i, "kontrollerar om ");

  s = s.replace(/^(?:Här|Då|Nu)\s+([a-zåäöA-ZÅÄÖ:-]+)\s+jag\s+/i, "$1 ");

  s = s.replace(
    /^(?:Här|Då|Nu)\s+(skriver|kan|går|renderar|läser|togglar|behöver|kopplar)\s+(användaren|JavaScript|tabellen|knappen|todos|listan|counters|varje\s+\S+)\s+/i,
    "$2 $1 ",
  );

  s = s.replace(/^Här\s+/i, "");

  s = s.replace(/^(?:Då|Nu)\s+(?=[a-zåäöA-ZÅÄÖ])/i, "");

  s = s.replace(/^Jag\s+([a-zåäöA-ZÅÄÖ:-]+)\s+/i, "$1 ");

  s = s.replace(/\bbehöver jag inte\b/gi, "behövs inte");
  s = s.replace(/\bså jag kan\b/gi, "så det går att");
  s = s.replace(/\bkan jag\b/gi, "går det att");
  s = s.replace(/\bjag kan\b/gi, "det går att");
  s = s.replace(/\bså jag skapar\b/gi, "därför skapas");
  s = s.replace(/\bså jag använder\b/gi, "därför används");
  s = s.replace(/\bså jag lyssnar på\b/gi, "därför kopplas lyssnaren till");
  s = s.replace(/\boch jag uppdaterar\b/gi, "och koden uppdaterar");
  s = s.replace(/\bjag hittar\b/gi, "koden hittar");
  s = s.replace(/\bobjekt jag redan har kopierat\b/gi, "objekt som redan har kopierats");
  s = s.replace(/\beftersom jag sparar\s+(\S+)\b/gi, "eftersom $1 sparas");
  s = s.replace(/\bnär jag klickar\b/gi, "när användaren klickar");
  s = s.replace(/\bnär jag vill\b/gi, "när man vill");
  s = s.replace(/\bnär jag tar fram\b/gi, "för att ta fram");
  s = s.replace(/\binnan jag\s+/gi, "innan man ");
  s = s.replace(/\bmen behöver skydda\b/gi, "men det kräver skydd");
  s = s.replace(/\bjag\s+/gi, "man ");

  s = s.replace(/^börjar med att skapa\s+/i, "skapar ");
  s = s.replace(/^börjar med att\s+/i, "lösningen inleds med att ");
  s = s.replace(/^börjar med lite produktdata\b/i, "definierar exempeldata för produkter");
  s = s.replace(/^börjar med lite exempeldata\b/i, "definierar exempeldata");
  s = s.replace(/^börjar med lite\s+/i, "definierar exempel på ");
  s = s.replace(/^börjar med några\s+/i, "definierar exempel på ");
  s = s.replace(/^börjar med en liten\s+/i, "definierar en enkel ");
  s = s.replace(/^börjar med\s+/i, "definierar ");
  s = s.replace(/^vill kunna\s+/i, "gör det möjligt att ");
  s = s.replace(/^vill\s+/i, "syftet är att ");
  s = s.replace(/^använder\s+(.+?)\s+när man vill\s+/i, "$1 används för att ");
  s = s.replace(/^läser datan när svaret är okej\.?$/i, "parsar svarsdatan när HTTP-svaret lyckas (response.ok).");
  s = s.replace(/\blåter dig\b/gi, "gör det möjligt att");
  s = s.replace(/\b(?:där|om|eftersom|när)\s+man vill\b/gi, "för att");
  s = s.replace(/\blite luft\b/gi, "luft");
  s = s.replace(/\blite senare\b/gi, "med fördröjning");
  s = s.replace(/\binte känns ihoptryckt\b/gi, "får tydlig luft");
  s = s.replace(/\bDe här värdena gör\b/g, "Dessa hjälpvärden gör");

  s = s.replace(/\s{2,}/g, " ").replace(/\s+([,;!?]|\.(?=\s|$))/g, "$1").trim();
  return capitalizeStart(s);
}

export function toPracticeText(text, language = "en") {
  if (!text || typeof text !== "string") return text || "";
  const trimmed = text.trim();
  if (!trimmed) return text;

  const isSv = language === "sv";
  const { label, body } = splitLabelPrefix(trimmed);
  const sentences = splitSentences(body);
  const transformed = sentences
    .map((sentence) =>
      isSv ? transformSentenceSv(sentence) : transformSentenceEn(sentence),
    )
    .filter(Boolean)
    .join(" ");

  return label ? `${label}${transformed}` : transformed;
}

export function toPracticePrompt(text, language = "en") {
  if (!text || typeof text !== "string") return text || "";
  let result = text.trim();
  if (!result) return text;

  if (language === "sv") {
    const strippedSv = result.replace(
      /^(?:Intervjuaren\s+(?:ber dig(?:\s+att)?|vill att du|frågar om du kan)|Du ska visa för intervjuaren(?:\s+hur du|\s+att)?|Visa för intervjuaren(?:\s+hur du|\s+att)?)\s+/i,
      "",
    );
    if (strippedSv !== result) {
      const svInfToImp = {
        bygga: "Bygg",
        lägga: "Lägg",
        göra: "Gör",
        skapa: "Skapa",
        visa: "Visa",
        implementera: "Implementera",
        läsa: "Läs",
        skriva: "Skriv",
        filtrera: "Filtrera",
        sortera: "Sortera",
        validera: "Validera",
        hantera: "Hantera",
        uppdatera: "Uppdatera",
      };
      result = strippedSv.replace(/^([a-zåäö]+)\b/i, (word) =>
        svInfToImp[word.toLowerCase()] || word,
      );
    }
    result = result.replace(
      /\s+(?:under|i)\s+(?:en\s+|den här\s+)?(?:intervju|intervjun|live-kodningen)\b/gi,
      "",
    );
    result = result.replace(/\s+för intervjuaren\b/gi, "");
  } else {
    result = result.replace(
      /^(?:(?:The\s+)?interviewer\s+(?:asks|wants)\s+you\s+to|Show\s+the\s+interviewer\s+(?:how\s+to\s+|how\s+you\s+)?|Demonstrate\s+to\s+the\s+interviewer\s+(?:how\s+to\s+)?)\s*/i,
      "",
    );
    result = result.replace(
      /\s+(?:during|in|for)\s+(?:an?\s+|the\s+)?(?:interview|live coding)\b/gi,
      "",
    );
  }

  result = result.replace(/\s{2,}/g, " ").replace(/\s+([,;!?]|\.(?=\s|$))/g, "$1").trim();
  return capitalizeStart(result);
}

function transformCommentLine(line, language) {
  const trimmed = line.trim();
  if (!trimmed) return line;

  if (FILE_HEADER_RE.test(trimmed)) {
    return line;
  }

  const jsxMatch = line.match(/^(\s*\{\/\*\s*)(.*?)(\s*\*\/\})$/);
  if (jsxMatch) {
    const [, prefix, body, suffix] = jsxMatch;
    if (!/[a-zA-ZÅÄÖåäö]/.test(body)) return line;
    return `${prefix}${toPracticeText(body, language)}${suffix}`;
  }

  const blockMatch = line.match(/^(\s*\/\*\s*)(.*?)(\s*\*\/)$/);
  if (blockMatch) {
    const [, prefix, body, suffix] = blockMatch;
    if (!/[a-zA-ZÅÄÖåäö]/.test(body)) return line;
    return `${prefix}${toPracticeText(body, language)}${suffix}`;
  }

  const htmlMatch = line.match(/^(\s*<!--\s*)(.*?)(\s*-->)$/);
  if (htmlMatch) {
    const [, prefix, body, suffix] = htmlMatch;
    if (!/[a-zA-ZÅÄÖåäö]/.test(body)) return line;
    return `${prefix}${toPracticeText(body, language)}${suffix}`;
  }

  const lineMatch = line.match(/^(\s*\/\/\s*)(.+)$/);
  if (lineMatch) {
    const [, prefix, body] = lineMatch;
    if (!/[a-zA-ZÅÄÖåäö]/.test(body)) return line;
    return `${prefix}${toPracticeText(body, language)}`;
  }

  return line;
}

export function toPracticeCodeComment(codeOrLine, language = "en") {
  if (!codeOrLine || typeof codeOrLine !== "string") return codeOrLine || "";
  if (!codeOrLine.includes("\n")) {
    return transformCommentLine(codeOrLine, language);
  }
  return codeOrLine
    .split("\n")
    .map((line) => transformCommentLine(line, language))
    .join("\n");
}

function toPracticeQuestionSv(question) {
  let q = question.trim();
  if (!q) return q;

  const exactMap = {
    "Hur skulle du förklara lösningen kort?":
      "Hur kan lösningen sammanfattas kort?",
    "Vad skulle du förbättra om du hade mer tid?":
      "Vilka förbättringar kan göras vidare?",
    "Varför valde du den här strukturen?":
      "Varför används den här strukturen?",
    "Vilka edge cases tänker du på?":
      "Vilka edge cases är viktiga att hantera?",
    "Varför hämtar du i useEffect?":
      "Varför hämtas data i useEffect?",
    "Varför har du en render-funktion?":
      "Varför används en render-funktion?",
    "Varför renderar du från arrayen?":
      "Varför sker renderingen från arrayen?",
    "Varför delar du upp overlay och modal-innehåll?":
      "Varför delas overlay och modal-innehåll upp?",
    "Varför stänger du på flera sätt?":
      "Varför kan modalen stängas på flera sätt?",
    "Varför disable:ar du knappar?":
      "Varför inaktiveras knappar?",
    "Varför går du tillbaka till sida 1?":
      "Varför återställs vyn till sida 1?",
    "Varför räknar du ut värdena utanför JSX?":
      "Varför räknas värdena ut utanför JSX?",
    "Varför bryter du ut columns?":
      "Varför bryts columns ut?",
    "Varför sparar du i localStorage?":
      "Varför sparas data i localStorage?",
    "Varför räknar du från listan?":
      "Varför beräknas antalet direkt från listan?",
    "Hur ser du till att bara en är öppen?":
      "Hur säkerställs det att bara en panel är öppen?",
    "Hur undviker du farlig HTML när du highlightar?":
      "Hur undviks farlig HTML vid highlightning?",
  };

  if (exactMap[q]) return exactMap[q];

  q = q.replace(
    /^Vad är viktigast att tänka på när du lägger till (.+?)\??$/i,
    "Vad är viktigast att tänka på kring $1?",
  );

  q = q.replace(/\bnär du markerar en todo\b/gi, "vid markering av en todo");
  q = q.replace(/\bnär du tar bort\b/gi, "vid borttagning");
  q = q.replace(/\bnär du highlightar\b/gi, "vid highlightning");
  q = q.replace(/\bnär du\s+/gi, "när man ");

  const svVerbPassive = {
    använder: "används",
    valde: "används",
    väljer: "väljs",
    kollar: "kontrolleras",
    visar: "visas",
    filtrerar: "filtreras listan",
    separerar: "separeras",
    sparar: "sparas",
    gör: "görs",
    håller: "hålls",
    kopierar: "kopieras",
    lägger: "läggs",
    skickar: "skickas",
    tömmer: "töms",
    uppdaterar: "uppdateras",
    räknar: "räknas",
    undviker: "undviks",
  };

  q = q.replace(
    /^(Varför|Hur)\s+([a-zåäö]+)\s+du\s+/i,
    (full, qWord, verb) => {
      const passive = svVerbPassive[verb.toLowerCase()];
      if (passive) return `${qWord} ${passive} `;
      return `${qWord} ${verb} man `;
    },
  );

  q = q.replace(/\bfiltreras listan listan\b/gi, "filtreras listan");
  q = q.replace(/\bdu\b/g, "man");

  return capitalizeStart(q);
}

function toPracticeQuestionEn(question) {
  let q = question.trim();
  if (!q) return q;

  q = q.replace(/^Why can you\s+/i, "Why is it possible to ");
  q = q.replace(/^How could you\s+/i, "How can an implementation ");
  q = q.replace(/^When would you\s+/i, "When should code ");

  const exactMap = {
    "How would you summarize the solution concisely?":
      "How can this solution be summarized concisely?",
    "What would you improve if you had additional time?":
      "What are the main next improvements to consider?",
    "Why did you choose this structure?": "Why is this structure used?",
    "Which edge cases are top of mind?":
      "Which edge cases are important to handle?",
    "Why do you fetch data inside useEffect?":
      "Why is data fetched inside useEffect?",
  };

  if (exactMap[q]) return exactMap[q];

  q = q.replace(
    /^What is most (?:important to consider|critical) when adding (.+?)\??$/i,
    "Key considerations when implementing $1",
  );

  q = q.replace(
    /^Why did you choose (.+?)\?$/i,
    "Why is $1 used?",
  );

  const useMatch = q.match(
    /^Why do you use (.+?)(\s+(?:here|when .+|for .+|instead of .+))?\?$/i,
  );
  if (useMatch) {
    const subject = useMatch[1].trim();
    const trailing = useMatch[2] || "";
    const isPlural = /\b(?:props|inputs|buttons|keys|items|hooks|refs|fields|components)\b$/i.test(
      subject,
    );
    return `Why ${isPlural ? "are" : "is"} ${subject} used${trailing}?`;
  }

  q = q.replace(/^Why do you\s+/i, "Why ");

  q = q.replace(/^How do you\s+/i, "How to ");

  q = q.replace(/^(What|How)\s+would you\s+/i, "$1 to ");

  return capitalizeStart(q);
}

export function toPracticeFollowUp(item, language = "en") {
  if (!item || typeof item !== "object") return item;
  const isSv = language === "sv";
  return {
    ...item,
    question:
      typeof item.question === "string"
        ? isSv
          ? toPracticeQuestionSv(item.question)
          : toPracticeQuestionEn(item.question)
        : item.question,
    answer:
      typeof item.answer === "string"
        ? toPracticeText(item.answer, language)
        : item.answer,
  };
}
