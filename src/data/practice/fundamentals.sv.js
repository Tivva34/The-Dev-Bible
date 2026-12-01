export const fundamentalsExamples = [
  {
    id: "fundamentals-loops",
    type: "fundamental",
    title: "Loop patterns",
    difficulty: "JavaScript",
    estimatedTime: "5 min",
    intro:
      "Loopar används när samma logik ska köras flera gånger. Valet beror på om jag behöver index, värden eller en ny array.",
    keyPoints: [
      "for passar när index eller break behövs.",
      "for...of passar när jag bara vill läsa värden.",
      "while passar när loopen styrs av ett villkor.",
      "map passar när jag vill skapa en ny array.",
    ],
    followUps: [
      {
        question: "När använder du map istället för for?",
        answer:
          "När jag vill skapa en ny array från en befintlig array utan att ändra originalet.",
      },
      {
        question: "När passar for-loop bättre?",
        answer:
          "När jag behöver index, vill kunna avbryta med break eller behöver mer kontroll över stegen.",
      },
    ],
    codeSections: [
      {
        id: "for-loop",
        feature: "feature-search",
        code: `// forLoop.js
// Här använder jag for när jag behöver index.
const numbers = [1, 2, 3];

// Här startar jag på index 0 och går tills listan tar slut.
for (let index = 0; index < numbers.length; index += 1) {
// Här kan jag använda både index och värdet på platsen.
  console.log(index, numbers[index]);
}`,
      },
      {
        id: "for-of-loop",
        feature: "feature-category",
        code: `// forOfLoop.js
// Här använder jag for...of när jag bara behöver värdet.
const names = ["Alice", "Alex", "Sam"];

// Här går loopen igenom ett namn i taget.
for (const name of names) {
// Här slipper jag tänka på index.
  console.log(name);
}`,
      },
      {
        id: "while-loop",
        feature: "feature-sort",
        code: `// whileLoop.js
// Här använder jag while när ett villkor styr hur länge loopen körs.
let attempts = 0;

// Här fortsätter loopen så länge villkoret är sant.
while (attempts < 3) {
// Här uppdaterar jag värdet så loopen inte kör för alltid.
  attempts += 1;
  console.log(attempts);
}`,
      },
      {
        id: "map-loop",
        feature: "feature-empty",
        code: `// mapExample.js
// Här använder jag map när jag vill skapa en ny array.
const prices = [100, 200, 300];

// Här returnerar varje varv ett nytt värde till den nya arrayen.
const pricesWithVat = prices.map((price) => price * 1.25);

console.log(pricesWithVat);`,
      },
    ],
  },
  {
    id: "fundamentals-if-statements",
    type: "fundamental",
    title: "Conditionals & branching",
    difficulty: "JavaScript",
    estimatedTime: "5 min",
    intro:
      "If-satser används när koden ska göra olika saker beroende på ett villkor. Jag försöker hålla villkoren tydliga och specialfall enkla att läsa.",
    keyPoints: [
      "Guard clauses gör specialfall tydliga.",
      "if/else passar när två vägar hör ihop.",
      "switch passar när ett värde har flera fasta lägen.",
      "ternary passar bara för små uttryck.",
    ],
    followUps: [
      {
        question: "Varför returnerar du tidigt?",
        answer:
          "Det gör varje specialfall tydligt och minskar behovet av nästlade if-satser.",
      },
      {
        question: "När hade du använt switch?",
        answer:
          "När samma värde kan ha flera tydliga lägen, till exempel loading, success och error.",
      },
    ],
    codeSections: [
      {
        id: "guard-clause",
        feature: "feature-search",
        code: `// guardClause.js
// Här hanterar jag specialfallen först.
function getStatusMessage(isLoading, error, users) {
// Här avbryter jag direkt om datan fortfarande laddas.
  if (isLoading) return "Loading...";

// Här avbryter jag direkt om något gick fel.
  if (error) return "Something went wrong";

// Här hanterar jag tom lista innan success-fallet.
  if (users.length === 0) return "No users found";

// Här hamnar jag bara om allt gick bra.
  return "Users loaded";
}`,
      },
      {
        id: "if-else",
        feature: "feature-category",
        code: `// ifElse.js
// Här använder jag if/else när det finns två tydliga vägar.
function getButtonText(isSaving) {
// Här visas en text när sparningen pågår.
  if (isSaving) {
    return "Saving...";
  }

// Här visas standardtexten annars.
  return "Save";
}`,
      },
      {
        id: "switch-status",
        feature: "feature-sort",
        code: `// switchStatus.js
// Här använder jag switch när status kan ha flera fasta värden.
function getMessage(status) {
  switch (status) {
    case "loading":
      return "Loading...";
    case "error":
      return "Something went wrong";
    case "success":
      return "Done";
    default:
      return "Unknown status";
  }
}`,
      },
    ],
  },
  {
    id: "fundamentals-array-methods",
    type: "fundamental",
    title: "Array methods",
    difficulty: "JavaScript",
    estimatedTime: "5 min",
    intro:
      "Array-metoder är vanliga i frontend eftersom UI ofta byggs från listor med data.",
    keyPoints: [
      "filter skapar en lista med items som matchar villkoret.",
      "map skapar en ny lista där varje item omvandlas.",
      "reduce räknar fram ett värde från hela listan.",
    ],
    followUps: [
      {
        question: "Varför är array-metoder vanliga i React?",
        answer:
          "React renderar ofta listor från data, och array-metoder låter mig skapa ny data utan att mutera originalet.",
      },
      {
        question: "När använder du reduce?",
        answer:
          "När jag vill räkna fram ett enda värde, till exempel totalpris, antal eller grupperad data.",
      },
    ],
    codeSections: [
      {
        id: "filter-method",
        feature: "feature-search",
        code: `// filterExample.js
// Här använder jag filter för att behålla det som matchar.
const products = [
  { name: "Laptop", inStock: true },
  { name: "Keyboard", inStock: false },
];

// Här skapas en ny lista med produkter i lager.
const inStockProducts = products.filter((product) => product.inStock);

console.log(inStockProducts);`,
      },
      {
        id: "map-method",
        feature: "feature-category",
        code: `// mapExample.js
// Här använder jag map för att omvandla varje item.
const products = [
  { name: "Laptop", price: 1200 },
  { name: "Keyboard", price: 150 },
];

// Här skapas en ny lista med bara produktnamnen.
const productNames = products.map((product) => product.name);

console.log(productNames);`,
      },
      {
        id: "reduce-method",
        feature: "feature-sort",
        code: `// reduceExample.js
// Här använder jag reduce för att räkna fram ett totalvärde.
const products = [
  { name: "Laptop", price: 1200 },
  { name: "Keyboard", price: 150 },
];

// Här börjar summan på 0 och ökar med varje pris.
const totalPrice = products.reduce((sum, product) => {
  return sum + product.price;
}, 0);

console.log(totalPrice);`,
      },
    ],
  },
  {
    id: "fundamentals-usestate",
    type: "fundamental",
    title: "useState",
    difficulty: "React",
    estimatedTime: "5 min",
    intro:
      "useState används när ett värde kan ändras och UI:t ska renderas om när värdet ändras.",
    keyPoints: [
      "State passar för input, toggle, aktiv flik och vald data.",
      "Värden som kan räknas ut behöver oftast inte egen state.",
      "Setter-funktionen används för att uppdatera värdet.",
    ],
    followUps: [
      {
        question: "När ska något inte vara state?",
        answer:
          "Om värdet kan räknas ut från props eller annan state behöver det oftast inte sparas separat.",
      },
      {
        question: "Varför använder du setter-funktionen?",
        answer:
          "React behöver setter-funktionen för att veta att värdet ändrats och att komponenten ska renderas om.",
      },
    ],
    codeSections: [
      {
        id: "counter-state",
        feature: "feature-search",
        code: `// Counter.jsx
// Här behöver jag useState eftersom användaren kan ändra värdet.
import { useState } from "react";

export default function Counter() {
// Här sparar jag värdet som visas i knappen.
  const [count, setCount] = useState(0);

// Här renderar jag knappen och uppdaterar state vid klick.
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`,
      },
      {
        id: "input-state",
        feature: "feature-category",
        code: `// NamePreview.jsx
// Här behöver jag state eftersom inputfältet ändras av användaren.
import { useState } from "react";

export default function NamePreview() {
// Här sparar jag texten användaren skriver.
  const [name, setName] = useState("");

// Här kopplar jag inputfältet till samma state.
  return (
    <section>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <p>{name}</p>
    </section>
  );
}`,
      },
    ],
  },
  {
    id: "fundamentals-useeffect",
    type: "fundamental",
    title: "useEffect",
    difficulty: "React",
    estimatedTime: "5 min",
    intro:
      "useEffect används när komponenten behöver synka med något utanför renderingen, till exempel fetch, localStorage eller event listeners.",
    keyPoints: [
      "Effekter körs efter render.",
      "Dependency-arrayen styr när effekten körs igen.",
      "Cleanup behövs för timers och event listeners.",
    ],
    followUps: [
      {
        question: "Vad betyder dependency-arrayen?",
        answer:
          "Den styr när effekten körs igen. En tom array betyder att effekten körs när komponenten mountas.",
      },
      {
        question: "När behövs cleanup?",
        answer:
          "När effekten startar något som lever vidare, till exempel event listeners, timers eller subscriptions.",
      },
    ],
    codeSections: [
      {
        id: "fetch-effect",
        feature: "feature-search",
        code: `// Users.jsx
// Här behöver jag useEffect eftersom komponenten hämtar data.
import { useEffect, useState } from "react";

export default function Users() {
// Här sparar jag datan som kommer från API:t.
  const [users, setUsers] = useState([]);

// Här körs fetch när komponenten mountas.
  useEffect(() => {
    async function loadUsers() {
      const response = await fetch("/api/users");
      const data = await response.json();
      setUsers(data);
    }

    loadUsers();
  }, []);

// Här renderar jag datan när den finns i state.
  return users.map((user) => <p key={user.id}>{user.name}</p>);
}`,
      },
      {
        id: "cleanup-effect",
        feature: "feature-category",
        code: `// WindowSize.jsx
// Här använder jag cleanup eftersom event listenern lever vidare.
import { useEffect, useState } from "react";

export default function WindowSize() {
// Här sparar jag bredden från browsern.
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
// Här uppdaterar jag state när fönstret ändras.
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

// Här tar jag bort lyssnaren när komponenten försvinner.
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return <p>{width}px</p>;
}`,
      },
    ],
  },
  {
    id: "fundamentals-props-callback",
    type: "fundamental",
    title: "Props & callbacks",
    difficulty: "React",
    estimatedTime: "5 min",
    intro:
      "Props skickar data ner till en komponent. Callback-funktioner låter child-komponenten meddela parenten när något händer.",
    keyPoints: [
      "Props går från parent till child.",
      "Callback skickas ner när child ska trigga något i parent.",
      "Parent äger ofta datan och beslutet.",
    ],
    followUps: [
      {
        question: "Varför ligger onSelect i parenten?",
        answer:
          "Parenten äger oftast datan eller beslutet, medan child-komponenten bara triggar händelsen.",
      },
      {
        question: "När använder du children?",
        answer:
          "När komponenten ska återanvända en ram eller layout men innehållet kan variera.",
      },
    ],
    codeSections: [
      {
        id: "props-example",
        feature: "feature-search",
        code: `// ProductCard.jsx
// Här tar child-komponenten emot data via props.
function ProductCard({ product }) {
// Här renderar jag produktens data.
  return (
    <article>
      <h2>{product.name}</h2>
      <p>{product.price}</p>
    </article>
  );
}`,
      },
      {
        id: "callback-example",
        feature: "feature-category",
        code: `// ProductCardWithCallback.jsx
// Här tar child-komponenten emot en callback från parenten.
function ProductCard({ product, onSelect }) {
// Här anropar jag callbacken när användaren klickar.
  return (
    <article>
      <h2>{product.name}</h2>
      <button onClick={() => onSelect(product.id)}>
        Select
      </button>
    </article>
  );
}`,
      },
    ],
  },
  {
    id: "fundamentals-fetch",
    type: "fundamental",
    title: "Fetch async/await",
    difficulty: "JavaScript",
    estimatedTime: "5 min",
    intro:
      "async/await gör asynkron kod lättare att läsa. Vid API-anrop behöver jag tänka på loading, error och data.",
    keyPoints: [
      "await väntar på ett Promise.",
      "try/catch fångar fel i det asynkrona flödet.",
      "response.ok bör kontrolleras i riktiga API-flöden.",
    ],
    followUps: [
      {
        question: "Varför try/catch?",
        answer:
          "Då kan jag hantera fel och visa ett tydligt fallback-läge istället för att appen kraschar.",
      },
      {
        question: "Vad saknas i ett riktigt API-flöde?",
        answer:
          "Jag hade även kontrollerat response.ok och visat loading samt error i UI:t.",
      },
    ],
    codeSections: [
      {
        id: "basic-fetch",
        feature: "feature-search",
        code: `// loadProducts.js
// Här gör jag funktionen async eftersom fetch är asynkront.
async function loadProducts() {
// Här fångar jag fel från nätverket eller JSON-parsning.
  try {
    const response = await fetch("/api/products");
    const products = await response.json();

    return products;
  } catch {
// Här returnerar jag ett säkert fallback-värde.
    return [];
  }
}`,
      },
      {
        id: "response-ok",
        feature: "feature-category",
        code: `// loadProductsWithStatus.js
// Här kontrollerar jag även om servern svarade med felstatus.
async function loadProducts() {
  const response = await fetch("/api/products");

// Här kastar jag ett fel om svaret inte är lyckat.
  if (!response.ok) {
    throw new Error("Could not load products");
  }

// Här läser jag datan när svaret är okej.
  return response.json();
}`,
      },
    ],
  },
  {
    id: "fundamentals-closures-scope",
    type: "fundamental",
    title: "Closures & lexikal räckvidd",
    difficulty: "JavaScript",
    estimatedTime: "6 min",
    intro:
      "En closure uppstår när en inre funktion minns variabler från sitt omgivande lexikala scope även efter att den yttre funktionen har kört klart. Closures ligger bakom privat state, factory-funktioner, memoization och React-hooks.",
    keyPoints: [
      "Lexikalt scope innebär att variabelåtkomst bestäms av var koden är skriven, inte var den anropas.",
      "Closures låter funktioner behålla privat state utan att exponera det i globalt scope.",
      "Factory-funktioner använder closures för att skapa fristående instanser med eget isolerat tillstånd.",
      "Använd let eller const i loopar så varje iteration får sin egen block-scopade bindning.",
    ],
    followUps: [
      {
        question: "Hur förklarar du en closure med en mening på en intervju?",
        answer:
          "En closure är en funktion ihopkopplad med referenser till sitt omgivande lexikala scope, vilket gör att den kan läsa yttre variabler även efter att den yttre funktionen har returnerat.",
      },
      {
        question: "Hur ger closures privat state i JavaScript?",
        answer:
          "Variabler som deklareras inne i en factory-funktion kan inte nås eller ändras direkt utifrån; omvärlden kan bara arbeta med dem via metoderna som returneras.",
      },
      {
        question: "Vad orsakar en stale closure i React och hur löser man det?",
        answer:
          "En callback eller effekt fångar ett gammalt state- eller prop-värde från en tidigare rendering. Lös det genom att lägga till beroendet i dependency-arrayen eller använda funktionell uppdatering som setCount((prev) => prev + 1).",
      },
    ],
    codeSections: [
      {
        id: "lexical-scope",
        feature: "feature-search",
        code: `// lexicalScope.js
// Här definierar den yttre funktionen en variabel i sitt lexikala scope.
function createGreeter(greeting) {
// Här minns den inre funktionen 'greeting' även efter att createGreeter returnerat.
  return function greet(name) {
    return \`\${greeting}, \${name}!\`;
  };
}

// Här får varje hälsningsfunktion sin egen inkapslade variabel.
const sayHello = createGreeter("Hello");
const sayHej = createGreeter("Hej");

console.log(sayHello("Alice")); // "Hello, Alice!"
console.log(sayHej("Sam"));      // "Hej, Sam!"`,
      },
      {
        id: "closure-factory",
        feature: "feature-category",
        code: `// privateCounter.js
// Här är count privat och kan inte ändras direkt utifrån.
function createCounter(initialValue = 0) {
  let count = initialValue;

// Här delar de returnerade metoderna samma inkapslade count.
  return {
    increment() {
      count += 1;
      return count;
    },
    reset() {
      count = initialValue;
      return count;
    },
    getValue() {
      return count;
    },
  };
}

const counter = createCounter(10);
console.log(counter.increment()); // 11
console.log(counter.getValue());  // 11`,
      },
      {
        id: "loop-closure-pitfall",
        feature: "feature-sort",
        code: `// loopClosure.js
// Här skapar let en ny block-scopad variabel för varje varv i loopen.
for (let i = 1; i <= 3; i += 1) {
// Här stänger varje callback runt sitt eget värde av i (1, 2, 3).
  setTimeout(() => {
    console.log("let:", i);
  }, i * 100);
}

// Obs: Med var hade alla callbacks delat samma i och skrivit ut 4, 4, 4.`,
      },
    ],
  },
  {
    id: "fundamentals-event-loop",
    type: "fundamental",
    title: "Event loop & asynkrona köer",
    difficulty: "JavaScript",
    estimatedTime: "7 min",
    intro:
      "JavaScript körs på en enda huvudtråd med en call stack, en microtask-kö och en macrotask-kö. Att förstå hur event loopen schemalägger arbete förklarar asynkron körordning och hjälper dig undvika fryst UI.",
    keyPoints: [
      "Synkron kod körs direkt och färdigställs på call stacken.",
      "Microtasks (Promise.then, catch, finally, queueMicrotask och fortsättningen efter await) töms helt så fort call stacken blir tom.",
      "Macrotasks (setTimeout, setInterval, DOM-events, I/O) körs en i taget efter att microtask-kön är tömd.",
      "Använd Promise.all eller Promise.allSettled för att köra oberoende asynkrona anrop parallellt.",
    ],
    followUps: [
      {
        question: "Varför körs Promise.resolve().then(...) före setTimeout(..., 0)?",
        answer:
          "Promise-callbacks hamnar i microtask-kön medan setTimeout schemalägger en macrotask. Event loopen tömmer alltid hela microtask-kön innan den tar nästa macrotask.",
      },
      {
        question: "Vad händer om en microtask hela tiden lägger till nya microtasks?",
        answer:
          "Det svälter ut macrotask-kön och blockerar webbläsarens rendering, eftersom event loopen inte går vidare till timers eller uppritning förrän microtask-kön är tom.",
      },
      {
        question: "När väljer du Promise.allSettled framför Promise.all?",
        answer:
          "Promise.all avbryter direkt om ett enda Promise misslyckas. Använd Promise.allSettled när du vill få tillbaka resultatet från alla anrop även om vissa kastar fel.",
      },
    ],
    codeSections: [
      {
        id: "execution-order",
        feature: "feature-search",
        code: `// eventLoopOrder.js
// 1. Körs synkront direkt på call stacken.
console.log("1: sync start");

// 4. Läggs i macrotask-kön.
setTimeout(() => {
  console.log("4: setTimeout (macrotask)");
}, 0);

// 3. Läggs i microtask-kön.
Promise.resolve().then(() => {
  console.log("3: Promise.then (microtask)");
});

// 2. Körs synkront innan några köade uppgifter.
console.log("2: sync end");
// Utskriftsordning: 1, 2, 3, 4`,
      },
      {
        id: "async-await-microtask",
        feature: "feature-category",
        code: `// asyncAwaitFlow.js
// Här körs allt före första await synkront.
async function fetchProfile() {
  console.log("A: inne i async-funktionen");

// Här pausas funktionen och resten schemaläggs som en microtask.
  const user = await Promise.resolve({ name: "Alice" });
  console.log("C: fortsätter efter await:", user.name);
}

fetchProfile();
// Här fortsätter synkron kod medan fetchProfile väntar.
console.log("B: efter anropet till fetchProfile");
// Utskriftsordning: A, B, C`,
      },
      {
        id: "promise-combinators",
        feature: "feature-sort",
        code: `// parallelRequests.js
// Här startar oberoende anrop samtidigt istället för ett i taget.
async function loadDashboard() {
  const results = await Promise.allSettled([
    fetch("/api/profile").then((res) => res.json()),
    fetch("/api/notifications").then((res) => res.json()),
  ]);

// Här kontrollerar jag varje resultat tryggt utan att allt kraschar vid ett fel.
  return results.map((result) =>
    result.status === "fulfilled" ? result.value : null
  );
}`,
      },
    ],
  },
  {
    id: "fundamentals-immutability",
    type: "fundamental",
    title: "Immutability & spread-mönster",
    difficulty: "JavaScript",
    estimatedTime: "6 min",
    intro:
      "Immutabla uppdateringar skapar nya objekt- eller array-referenser istället för att ändra originalet på plats. Tillsammans med destructuring och spread/rest gör det state förutsägbart och låter React upptäcka ändringar korrekt.",
    keyPoints: [
      "Destructuring plockar ut fält eller element tydligt och stöder standardvärden.",
      "Spread (...) skapar en ytlig kopia för icke-muterande uppdateringar; rest (...) samlar upp resten.",
      "För arrayer används spread, filter och map istället för muterande metoder som push eller splice.",
      "Nästlade objekt kräver att varje ändrad nivå kopieras, eller att structuredClone används för djup kopiering.",
    ],
    followUps: [
      {
        question: "Varför är immutability så viktigt i React och state-hantering?",
        answer:
          "React jämför objekt- och array-referenser med Object.is för att avgöra om state ändrats. Muterar du samma referens märker inte React ändringen och kan hoppa över omrendering.",
      },
      {
        question: "Vilken är den vanligaste fallgropen med spread-operatorn?",
        answer:
          "Spread gör bara en ytlig kopia (shallow copy). Nästlade objekt och arrayer delar fortfarande samma referens som originalet, så en ändring där påverkar båda.",
      },
      {
        question: "När bör man använda structuredClone istället för spread?",
        answer:
          "När du behöver en riktig djup kopia av djupt nästlad data (inklusive Map, Set och Date) utan att manuellt sprida varje nivå.",
      },
    ],
    codeSections: [
      {
        id: "destructuring-rest",
        feature: "feature-search",
        code: `// destructuringRest.js
const user = { id: 1, name: "Alice", role: "admin", active: true };

// Här plockar jag ut role med standardvärde och samlar resten i ett nytt objekt.
const { role = "guest", ...publicProfile } = user;

// Här tar array-destructuring första elementet och resten i en ny lista.
const [firstTask, ...remainingTasks] = ["Design", "Build", "Test"];

console.log(role, publicProfile);
console.log(firstTask, remainingTasks);`,
      },
      {
        id: "immutable-object-update",
        feature: "feature-category",
        code: `// immutableObject.js
const state = {
  user: { name: "Alice", theme: "light" },
  notifications: 2,
};

// Här kopierar jag både toppnivån och det nästlade user-objektet.
const nextState = {
  ...state,
  user: {
    ...state.user,
    theme: "dark",
  },
};

// Här är originalobjektet helt oförändrat.
console.log(state.user.theme);     // "light"
console.log(nextState.user.theme); // "dark"`,
      },
      {
        id: "immutable-array-crud",
        feature: "feature-sort",
        code: `// immutableArray.js
const todos = [
  { id: 1, title: "Write tests", done: false },
  { id: 2, title: "Ship feature", done: false },
];

// Här lägger jag till ett item utan att mutera originalarrayen.
const added = [...todos, { id: 3, title: "Review PR", done: false }];

// Här uppdaterar jag ett enskilt item immutabelt med map.
const toggled = added.map((todo) =>
  todo.id === 1 ? { ...todo, done: !todo.done } : todo
);

// Här tar jag bort ett item immutabelt med filter.
const remaining = toggled.filter((todo) => todo.id !== 2);`,
      },
    ],
  },
  {
    id: "fundamentals-typescript",
    type: "fundamental",
    title: "TypeScript i praktiken",
    difficulty: "TypeScript",
    estimatedTime: "7 min",
    intro:
      "TypeScript lägger till statisk typkontroll ovanpå JavaScript så att fel fångas redan vid kompilering och datakontrakt blir tydliga mellan komponenter och API:er.",
    keyPoints: [
      "Använd interface för utbyggbara objektkontrakt och type för unioner, primitiver och hjälptyper.",
      "Discriminated unions låter TypeScript smalna av typer säkert i switch- och if-satser.",
      "Generics (<T>) bevarar exakta typer i återanvändbara funktioner, hooks och API-anrop.",
      "Föredra unknown framför any så att du tvingas kontrollera typen innan värdet används.",
    ],
    followUps: [
      {
        question: "När väljer du interface framför type (och tvärtom)?",
        answer:
          "Båda fungerar för objekttyper, men interface stöder extends och declaration merging för kontrakt, medan type krävs för unioner, primitiver, tupler och mapped types.",
      },
      {
        question: "Varför är discriminated unions så bra för UI-state?",
        answer:
          "Genom ett fast status-fält som 'loading' | 'error' | 'success' förhindrar TypeScript omöjliga tillstånd, till exempel att både error och data finns samtidigt.",
      },
      {
        question: "Vad är skillnaden mellan unknown och any?",
        answer:
          "any stänger av typkontrollen helt. unknown accepterar vilket värde som helst, men TypeScript kräver att du först verifierar typen med exempelvis typeof innan du använder det.",
      },
    ],
    codeSections: [
      {
        id: "interface-vs-type",
        feature: "feature-search",
        code: `// interfaceVsType.ts
// Här definierar interface ett återanvändbart objektkontrakt.
interface User {
  id: string;
  name: string;
}

// Här bygger ett interface vidare på ett annat.
interface AdminUser extends User {
  permissions: string[];
}

// Här används type för en union av fasta strängvärden.
type Role = "viewer" | "editor" | "admin";`,
      },
      {
        id: "union-narrowing",
        feature: "feature-category",
        code: `// discriminatedUnion.ts
// Här har varje läge en egen unik 'status'-tagg.
type RequestState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: T };

// Här smalnar switch av unionen så TypeScript vet exakt vilka fält som finns.
function renderState(state: RequestState<string[]>) {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "error":
      return \`Error: \${state.message}\`;
    case "success":
      return \`Loaded \${state.data.length} items\`;
  }
}`,
      },
      {
        id: "generics-pattern",
        feature: "feature-sort",
        code: `// generics.ts
// Här behåller <T> den exakta elementtypen istället för att tappa typinfo.
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

// Här räknar TypeScript ut number | undefined och string | undefined.
const firstNumber = getFirstItem([10, 20, 30]);
const firstName = getFirstItem(["Alice", "Sam"]);

// Här kräver en generic constraint att objektet har ett id-fält.
function findById<T extends { id: string }>(items: T[], id: string) {
  return items.find((item) => item.id === id);
}`,
      },
    ],
  },
  {
    id: "fundamentals-big-o",
    type: "fundamental",
    title: "Big-O & Map/Set-uppslag",
    difficulty: "JavaScript",
    estimatedTime: "6 min",
    intro:
      "Big-O beskriver hur körtid och minne växer när datamängden ökar. Att byta nästlade array-loopar mot uppslag i Map eller Set är en av de vanligaste och mest effektiva optimeringarna på tekniska intervjuer.",
    keyPoints: [
      "O(1) är konstant tid (indexuppslag i array, Map.get och Set.has).",
      "O(n) är linjär tid (en enkel genomgång av en lista med loop, map eller filter).",
      "O(n^2) är kvadratisk tid (nästlade loopar eller .includes()/.find() inne i en loop).",
      "Att indexera data i en Set eller Map sänker ofta O(n * m) till O(n + m).",
    ],
    followUps: [
      {
        question: "Hur upptäcker man en oavsiktlig O(n^2)-flaskhals i JavaScript?",
        answer:
          "Leta efter array-metoder som skannar linjärt - som includes, indexOf, find eller filter - när de anropas inuti en annan loop över stora listor.",
      },
      {
        question: "När bör du välja Map istället för ett vanligt objekt {}?",
        answer:
          "Välj Map när nycklarna inte är strängar, när nycklar läggs till och tas bort ofta, när du behöver pålitlig .size eller vill undvika kollisioner med Object.prototype.",
      },
      {
        question: "Vilken avvägning gör man när man inför en Set eller Map?",
        answer:
          "Det är en minne-mot-tid-avvägning: du använder O(n) extra minne för att lagra strukturen i utbyte mot att sänka tidskomplexiteten från O(n^2) till O(n).",
      },
    ],
    codeSections: [
      {
        id: "nested-vs-set",
        feature: "feature-search",
        code: `// setLookup.js
// Långsamt O(n * m): .includes() skannar selectedIds för varje produkt.
// const active = products.filter((p) => selectedIds.includes(p.id));

// Snabbt O(n + m): bygg ett Set en gång för O(1)-uppslag.
function getSelectedProducts(products, selectedIds) {
  const selectedSet = new Set(selectedIds);

// Här kontrollerar Set.has() träff på konstant tid.
  return products.filter((product) => selectedSet.has(product.id));
}`,
      },
      {
        id: "map-index-lookup",
        feature: "feature-category",
        code: `// mapLookup.js
// Här indexerar jag användare på id en gång på O(n)-tid.
function attachAuthors(posts, users) {
  const usersById = new Map(users.map((user) => [user.id, user]));

// Här slår varje inlägg upp sin författare på O(1) istället för att loopa users.
  return posts.map((post) => ({
    ...post,
    author: usersById.get(post.authorId) ?? null,
  }));
}`,
      },
      {
        id: "frequency-map",
        feature: "feature-sort",
        code: `// frequencyCounter.js
// Här räknar jag förekomster i en enda O(n)-genomgång med Map.
function countByCategory(items) {
  const counts = new Map();

  for (const item of items) {
    const current = counts.get(item.category) ?? 0;
    counts.set(item.category, current + 1);
  }

  return counts;
}`,
      },
    ],
  },
];
