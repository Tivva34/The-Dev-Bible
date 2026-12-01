export const fundamentalsExamples = [
  {
    "id": "fundamentals-loops",
    "type": "fundamental",
    "title": "Loop patterns",
    "difficulty": "JavaScript",
    "estimatedTime": "5 min",
    "intro": "Loops are used when the same logic needs to execute repeatedly. The choice depends on whether index, values, or a newly mapped array is required.",
    "keyPoints": [
      "for-loop is suitable when you have an index or need full control.",
      "for..of is cleanest for iterating directly over array elements.",
      "while is suitable when an unknown condition determines when to stop.",
      "Avoid infinite loops by ensuring the loop condition eventually turns false."
    ],
    "followUps": [
      {
        "question": "When do you use map instead of a for-loop?",
        "answer": "When I want to create a new array from an existing one without mutating the original dataset."
      },
      {
        "question": "When is a traditional for-loop better?",
        "answer": "When I need explicit indices, need to abort iteration early with break, or need fine-grained control over step sizing."
      }
    ],
    "codeSections": [
      {
        "id": "for-loop",
        "feature": "feature-search",
        "code": "// forLoop.js\n// Here I use for when I need the index.\nconst numbers = [1, 2, 3];\n\n// Here I start at index 0 and continue until the list ends.\nfor (let index = 0; index < numbers.length; index += 1) {\n// Here I can use both the index and the value at that position.\n  console.log(index, numbers[index]);\n}"
      },
      {
        "id": "for-of-loop",
        "feature": "feature-category",
        "code": "// forOfLoop.js\n// Here I use for...of when I only need the value.\nconst names = [\"Alice\", \"Alex\", \"Sam\"];\n\n// Here the loop goes through one name at a time.\nfor (const name of names) {\n// Here I don't need to track the index.\n  console.log(name);\n}"
      },
      {
        "id": "while-loop",
        "feature": "feature-sort",
        "code": "// whileLoop.js\n// Here I use while when a condition dictates how long the loop runs.\nlet attempts = 0;\n\n// Here the loop continues as long as the condition remains true.\nwhile (attempts < 3) {\n// Here I update the value so the loop doesn't run forever.\n  attempts += 1;\n  console.log(attempts);\n}"
      },
      {
        "id": "map-loop",
        "feature": "feature-empty",
        "code": "// mapExample.js\n// Here I use map when I want to create a new array.\nconst prices = [100, 200, 300];\n\n// Here each iteration returns a new transformed value to the new array.\nconst pricesWithVat = prices.map((price) => price * 1.25);\n\nconsole.log(pricesWithVat);"
      }
    ]
  },
  {
    "id": "fundamentals-if-statements",
    "type": "fundamental",
    "title": "Conditionals & branching",
    "difficulty": "JavaScript",
    "estimatedTime": "5 min",
    "intro": "Conditionals control what code executes based on whether a condition evaluates to true or false.",
    "keyPoints": [
      "if / else if handles multiple conditional branches in sequence.",
      "Ternary operator is suitable for simple inline expressions.",
      "Early return makes functions easier to read by exiting early on error cases.",
      "Keep conditions clear and avoid deeply nested if statements."
    ],
    "followUps": [
      {
        "question": "When do you use a ternary over if/else?",
        "answer": "When I need to choose between two values directly in an expression, for example setting a class name or in JSX."
      },
      {
        "question": "Why use early returns?",
        "answer": "It handles edge cases early so the rest of the function can run cleanly without extra nesting."
      }
    ],
    "codeSections": [
      {
        "id": "guard-clause",
        "feature": "feature-search",
        "code": "// guardClause.js\n// Here I handle edge cases and early exits first.\nfunction getStatusMessage(isLoading, error, users) {\n// Here I exit early if the data is still loading.\n  if (isLoading) return \"Loading...\";\n\n// Here I exit early if something went wrong.\n  if (error) return \"Something went wrong\";\n\n// Here I handle empty list before the success case.\n  if (users.length === 0) return \"No users found\";\n\n// Here I only arrive if everything succeeded.\n  return \"Users loaded\";\n}"
      },
      {
        "id": "if-else",
        "feature": "feature-category",
        "code": "// ifElse.js\n// Here I use if/else when there are two distinct paths.\nfunction getButtonText(isSaving) {\n// Here text is shown while the save is in progress.\n  if (isSaving) {\n    return \"Saving...\";\n  }\n\n// Here standard text is shown otherwise.\n  return \"Save\";\n}"
      },
      {
        "id": "switch-status",
        "feature": "feature-sort",
        "code": "// switchStatus.js\n// Here I use switch when status can have several distinct predefined values.\nfunction getMessage(status) {\n  switch (status) {\n    case \"loading\":\n      return \"Loading...\";\n    case \"error\":\n      return \"Something went wrong\";\n    case \"success\":\n      return \"Done\";\n    default:\n      return \"Unknown status\";\n  }\n}"
      }
    ]
  },
  {
    "id": "fundamentals-array-methods",
    "type": "fundamental",
    "title": "Array methods",
    "difficulty": "JavaScript",
    "estimatedTime": "5 min",
    "intro": "Array methods let you transform, filter, and summarize datasets cleanly without manual loops.",
    "keyPoints": [
      "filter creates a list of items that match the condition.",
      "map creates a new list where each item is transformed.",
      "reduce computes a single value from the entire list."
    ],
    "followUps": [
      {
        "question": "What is the difference between find and filter?",
        "answer": "find returns the first matching element, while filter returns an array of all matching elements."
      },
      {
        "question": "When is reduce the right choice?",
        "answer": "When you need to compute a total, group items, or transform an array into an object."
      }
    ],
    "codeSections": [
      {
        "id": "filter-method",
        "feature": "feature-search",
        "code": "// filterExample.js\n// Here I use filter to keep only elements matching the condition.\nconst products = [\n  { name: \"Laptop\", inStock: true },\n  { name: \"Keyboard\", inStock: false },\n];\n\n// Here a new array of in-stock products is created.\nconst inStockProducts = products.filter((product) => product.inStock);\n\nconsole.log(inStockProducts);"
      },
      {
        "id": "map-method",
        "feature": "feature-category",
        "code": "// mapExample.js\n// Here I use map to transform each item.\nconst products = [\n  { name: \"Laptop\", price: 1200 },\n  { name: \"Keyboard\", price: 150 },\n];\n\n// Here a new list containing only the product names is created.\nconst productNames = products.map((product) => product.name);\n\nconsole.log(productNames);"
      },
      {
        "id": "reduce-method",
        "feature": "feature-sort",
        "code": "// reduceExample.js\n// Here I use reduce to compute an accumulated total.\nconst products = [\n  { name: \"Laptop\", price: 1200 },\n  { name: \"Keyboard\", price: 150 },\n];\n\n// Here the sum starts at 0 and increments with each product price.\nconst totalPrice = products.reduce((sum, product) => {\n  return sum + product.price;\n}, 0);\n\nconsole.log(totalPrice);"
      }
    ]
  },
  {
    "id": "fundamentals-usestate",
    "type": "fundamental",
    "title": "useState",
    "difficulty": "React",
    "estimatedTime": "5 min",
    "intro": "useState lets React components preserve state that re-renders the UI when updated.",
    "keyPoints": [
      "State is suitable for input, toggle, active tab, and selected data.",
      "Values that can be computed usually do not need their own state.",
      "The setter function is used to update the value."
    ],
    "followUps": [
      {
        "question": "Why use functional updates with setState?",
        "answer": "When the new state depends on the previous state, it prevents race condition bugs from queued updates."
      },
      {
        "question": "Why shouldn't you mutate state directly?",
        "answer": "React compares references to detect changes; direct mutation skips re-rendering."
      }
    ],
    "codeSections": [
      {
        "id": "counter-state",
        "feature": "feature-search",
        "code": "// Counter.jsx\n// Here I need useState because the user can change the value.\nimport { useState } from \"react\";\n\nexport default function Counter() {\n// Here I store the value displayed inside the button.\n  const [count, setCount] = useState(0);\n\n// Here I render the button and update state on click.\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Count: {count}\n    </button>\n  );\n}"
      },
      {
        "id": "input-state",
        "feature": "feature-category",
        "code": "// NamePreview.jsx\n// Here I need state because the input field is changed by the user.\nimport { useState } from \"react\";\n\nexport default function NamePreview() {\n// Here I store the text typed by the user.\n  const [name, setName] = useState(\"\");\n\n// Here I bind the input field to that same state.\n  return (\n    <section>\n      <input\n        value={name}\n        onChange={(event) => setName(event.target.value)}\n      />\n      <p>{name}</p>\n    </section>\n  );\n}"
      }
    ]
  },
  {
    "id": "fundamentals-useeffect",
    "type": "fundamental",
    "title": "useEffect",
    "difficulty": "React",
    "estimatedTime": "5 min",
    "intro": "useEffect handles side effects such as data fetching, event subscriptions, and DOM synchronization.",
    "keyPoints": [
      "Effects run after render.",
      "The dependency array controls when the effect runs again.",
      "Cleanup is needed for timers and event listeners."
    ],
    "followUps": [
      {
        "question": "What happens if you omit the dependency array?",
        "answer": "The effect executes after every single render, which often leads to performance issues or infinite loops."
      },
      {
        "question": "When is a cleanup function necessary?",
        "answer": "When setting up event listeners, intervals, timeouts, or WebSocket connections that must be cleared when unmounting."
      }
    ],
    "codeSections": [
      {
        "id": "fetch-effect",
        "feature": "feature-search",
        "code": "// Users.jsx\n// Here I need useEffect because the component fetches data.\nimport { useEffect, useState } from \"react\";\n\nexport default function Users() {\n// Here I store the data received from the API.\n  const [users, setUsers] = useState([]);\n\n// Here fetch runs once when the component mounts.\n  useEffect(() => {\n    async function loadUsers() {\n      const response = await fetch(\"/api/users\");\n      const data = await response.json();\n      setUsers(data);\n    }\n\n    loadUsers();\n  }, []);\n\n// Here I render the data once it exists in state.\n  return users.map((user) => <p key={user.id}>{user.name}</p>);\n}"
      },
      {
        "id": "cleanup-effect",
        "feature": "feature-category",
        "code": "// WindowSize.jsx\n// Here I use cleanup because the event listener outlives individual renders.\nimport { useEffect, useState } from \"react\";\n\nexport default function WindowSize() {\n// Here I store the window width from the browser.\n  const [width, setWidth] = useState(window.innerWidth);\n\n  useEffect(() => {\n// Here I update state whenever the window is resized.\n    function handleResize() {\n      setWidth(window.innerWidth);\n    }\n\n    window.addEventListener(\"resize\", handleResize);\n\n// Here I remove the listener when the component unmounts.\n    return () => window.removeEventListener(\"resize\", handleResize);\n  }, []);\n\n  return <p>{width}px</p>;\n}"
      }
    ]
  },
  {
    "id": "fundamentals-props-callback",
    "type": "fundamental",
    "title": "Props & callbacks",
    "difficulty": "React",
    "estimatedTime": "5 min",
    "intro": "Props pass data down to children, while callback functions communicate events and user actions back up to parents.",
    "keyPoints": [
      "Props flow from parent to child.",
      "Callbacks are passed down when a child needs to trigger something in the parent.",
      "The parent often owns the data and the decision."
    ],
    "followUps": [
      {
        "question": "What is prop drilling and how do you avoid it?",
        "answer": "Passing props through layers that don't need them. Avoid it with component composition, Context, or state management."
      },
      {
        "question": "Why should callbacks be passed as props?",
        "answer": "It keeps children presentationally focused while parent components own state and business logic."
      }
    ],
    "codeSections": [
      {
        "id": "props-example",
        "feature": "feature-search",
        "code": "// ProductCard.jsx\n// Here the child component receives data via props.\nfunction ProductCard({ product }) {\n// Here I render the product's data.\n  return (\n    <article>\n      <h2>{product.name}</h2>\n      <p>{product.price}</p>\n    </article>\n  );\n}"
      },
      {
        "id": "callback-example",
        "feature": "feature-category",
        "code": "// ProductCardWithCallback.jsx\n// Here the child component receives a callback from the parent.\nfunction ProductCard({ product, onSelect }) {\n// Here I invoke the callback when the user clicks the button.\n  return (\n    <article>\n      <h2>{product.name}</h2>\n      <button onClick={() => onSelect(product.id)}>\n        Select\n      </button>\n    </article>\n  );\n}"
      }
    ]
  },
  {
    "id": "fundamentals-fetch",
    "type": "fundamental",
    "title": "Fetch async/await",
    "difficulty": "JavaScript",
    "estimatedTime": "5 min",
    "intro": "async/await provides clean, readable syntax for handling asynchronous operations and network requests.",
    "keyPoints": [
      "await waits for a Promise.",
      "try/catch catches errors in the asynchronous flow.",
      "response.ok should be checked in real API flows."
    ],
    "followUps": [
      {
        "question": "Why check res.ok with fetch?",
        "answer": "fetch does not reject on HTTP error codes like 404 or 500; it only rejects on network failures."
      },
      {
        "question": "How do you handle multiple parallel requests?",
        "answer": "Use Promise.all([fetch1, fetch2]) to execute them concurrently instead of awaiting sequentially."
      }
    ],
    "codeSections": [
      {
        "id": "basic-fetch",
        "feature": "feature-search",
        "code": "// loadProducts.js\n// Here I declare the function async because fetch is asynchronous.\nasync function loadProducts() {\n// Here I catch network or JSON parsing errors.\n  try {\n    const response = await fetch(\"/api/products\");\n    const products = await response.json();\n\n    return products;\n  } catch {\n// Here I return a safe fallback value.\n    return [];\n  }\n}"
      },
      {
        "id": "response-ok",
        "feature": "feature-category",
        "code": "// loadProductsWithStatus.js\n// Here I also verify whether the server returned an error status.\nasync function loadProducts() {\n  const response = await fetch(\"/api/products\");\n\n// Here I throw an error if the response status is not successful.\n  if (!response.ok) {\n    throw new Error(\"Could not load products\");\n  }\n\n// Here I parse the data when the response is OK.\n  return response.json();\n}"
      }
    ]
  },
  {
    "id": "fundamentals-closures-scope",
    "type": "fundamental",
    "title": "Closures & lexical scope",
    "difficulty": "JavaScript",
    "estimatedTime": "6 min",
    "intro": "A closure is created when an inner function remembers variables from its outer lexical scope even after the outer function has finished executing. Closures power data privacy, factories, memoization, and React hooks.",
    "keyPoints": [
      "Lexical scope means variable access is determined by where code is written, not where it is called.",
      "Closures let functions retain private state without exposing it to the global scope.",
      "Factory functions use closures to create independent instances with isolated state.",
      "Use let or const in loops so each iteration gets its own block-scoped binding."
    ],
    "followUps": [
      {
        "question": "How would you explain a closure in one sentence during an interview?",
        "answer": "A closure is a function bundled together with references to its surrounding lexical environment, allowing it to access outer variables even after the outer function returns."
      },
      {
        "question": "How do closures enable private state in JavaScript?",
        "answer": "Variables declared inside a factory function cannot be read or mutated directly from outside; external code can only interact with them through the returned methods."
      },
      {
        "question": "What causes a stale closure in React, and how do you fix it?",
        "answer": "A callback or effect captures an outdated state or prop value from an earlier render. Fix it by listing the dependency in the dependency array or using a functional state update like setCount((prev) => prev + 1)."
      }
    ],
    "codeSections": [
      {
        "id": "lexical-scope",
        "feature": "feature-search",
        "code": "// lexicalScope.js\n// Here outer defines a variable in its lexical scope.\nfunction createGreeter(greeting) {\n// Here the inner function remembers 'greeting' even after createGreeter returns.\n  return function greet(name) {\n    return `${greeting}, ${name}!`;\n  };\n}\n\n// Here each greeter closes over its own greeting value.\nconst sayHello = createGreeter(\"Hello\");\nconst sayHej = createGreeter(\"Hej\");\n\nconsole.log(sayHello(\"Alice\")); // \"Hello, Alice!\"\nconsole.log(sayHej(\"Sam\"));      // \"Hej, Sam!\""
      },
      {
        "id": "closure-factory",
        "feature": "feature-category",
        "code": "// privateCounter.js\n// Here count is private and cannot be modified directly from outside.\nfunction createCounter(initialValue = 0) {\n  let count = initialValue;\n\n// Here the returned methods share access to the same closed-over count.\n  return {\n    increment() {\n      count += 1;\n      return count;\n    },\n    reset() {\n      count = initialValue;\n      return count;\n    },\n    getValue() {\n      return count;\n    },\n  };\n}\n\nconst counter = createCounter(10);\nconsole.log(counter.increment()); // 11\nconsole.log(counter.getValue());  // 11"
      },
      {
        "id": "loop-closure-pitfall",
        "feature": "feature-sort",
        "code": "// loopClosure.js\n// Here using let creates a fresh block-scoped binding per iteration.\nfor (let i = 1; i <= 3; i += 1) {\n// Here each callback closes over its own value of i (1, 2, 3).\n  setTimeout(() => {\n    console.log(\"let:\", i);\n  }, i * 100);\n}\n\n// Note: With var, all callbacks would share one function-scoped i and log 4, 4, 4."
      }
    ]
  },
  {
    "id": "fundamentals-event-loop",
    "type": "fundamental",
    "title": "Event loop & async queues",
    "difficulty": "JavaScript",
    "estimatedTime": "7 min",
    "intro": "JavaScript runs on a single main thread using a call stack, a microtask queue, and a macrotask queue. Understanding how the event loop schedules work explains async execution order and prevents UI freezes.",
    "keyPoints": [
      "Synchronous code runs immediately to completion on the call stack.",
      "Microtasks (Promise.then, catch, finally, queueMicrotask, await continuations) drain completely right after the call stack clears.",
      "Macrotasks (setTimeout, setInterval, DOM events, I/O callbacks) run one per event loop turn after microtasks finish.",
      "Use Promise.all or Promise.allSettled to run independent async operations concurrently."
    ],
    "followUps": [
      {
        "question": "Why does Promise.resolve().then(...) run before setTimeout(..., 0)?",
        "answer": "Promise callbacks are queued as microtasks, whereas setTimeout schedules a macrotask. The event loop always empties the entire microtask queue before picking the next macrotask."
      },
      {
        "question": "What happens if a microtask keeps scheduling more microtasks?",
        "answer": "It starves the macrotask queue and blocks rendering, because the event loop will not move on to timers or browser paint until the microtask queue is empty."
      },
      {
        "question": "When should you use Promise.allSettled instead of Promise.all?",
        "answer": "Promise.all fails fast as soon as any single promise rejects. Use Promise.allSettled when you want all results regardless of whether some requests fail."
      }
    ],
    "codeSections": [
      {
        "id": "execution-order",
        "feature": "feature-search",
        "code": "// eventLoopOrder.js\n// 1. Runs synchronously on the call stack.\nconsole.log(\"1: sync start\");\n\n// 4. Scheduled in the macrotask queue.\nsetTimeout(() => {\n  console.log(\"4: setTimeout (macrotask)\");\n}, 0);\n\n// 3. Scheduled in the microtask queue.\nPromise.resolve().then(() => {\n  console.log(\"3: Promise.then (microtask)\");\n});\n\n// 2. Runs synchronously before any queued task.\nconsole.log(\"2: sync end\");\n// Output order: 1, 2, 3, 4"
      },
      {
        "id": "async-await-microtask",
        "feature": "feature-category",
        "code": "// asyncAwaitFlow.js\n// Here everything before the first await runs synchronously.\nasync function fetchProfile() {\n  console.log(\"A: inside async function\");\n\n// Here the function pauses and schedules the rest as a microtask.\n  const user = await Promise.resolve({ name: \"Alice\" });\n  console.log(\"C: resumed after await:\", user.name);\n}\n\nfetchProfile();\n// Here synchronous code continues while fetchProfile is suspended.\nconsole.log(\"B: after calling fetchProfile\");\n// Output order: A, B, C"
      },
      {
        "id": "promise-combinators",
        "feature": "feature-sort",
        "code": "// parallelRequests.js\n// Here independent requests start at the same time instead of sequentially.\nasync function loadDashboard() {\n  const results = await Promise.allSettled([\n    fetch(\"/api/profile\").then((res) => res.json()),\n    fetch(\"/api/notifications\").then((res) => res.json()),\n  ]);\n\n// Here I inspect each settled outcome safely.\n  return results.map((result) =>\n    result.status === \"fulfilled\" ? result.value : null\n  );\n}"
      }
    ]
  },
  {
    "id": "fundamentals-immutability",
    "type": "fundamental",
    "title": "Immutability & spread patterns",
    "difficulty": "JavaScript",
    "estimatedTime": "6 min",
    "intro": "Immutable updates create new object or array references instead of mutating existing ones in place. Combined with destructuring and spread/rest syntax, this keeps state predictable and enables reliable change detection in React.",
    "keyPoints": [
      "Destructuring extracts properties or array elements concisely, with optional default values.",
      "Spread (...) creates a shallow copy for non-mutating updates; rest (...) collects remaining items.",
      "For arrays, prefer spread, filter, and map over mutating methods like push, splice, or sort in place.",
      "Nested objects require copying each modified level or using structuredClone for a deep copy."
    ],
    "followUps": [
      {
        "question": "Why does immutability matter in React and state management?",
        "answer": "React compares object and array references with Object.is to decide whether state changed. Mutating an existing reference hides the change and can prevent components from re-rendering."
      },
      {
        "question": "What is the main pitfall of copying an object with the spread operator?",
        "answer": "Spread only performs a shallow copy. Any nested objects or arrays still share the same reference as the original, so mutating a nested property mutates both."
      },
      {
        "question": "When would you use structuredClone instead of object spread?",
        "answer": "When you need a true deep clone of deeply nested data structures (including Maps, Sets, and Dates) without manually spreading every level."
      }
    ],
    "codeSections": [
      {
        "id": "destructuring-rest",
        "feature": "feature-search",
        "code": "// destructuringRest.js\nconst user = { id: 1, name: \"Alice\", role: \"admin\", active: true };\n\n// Here I extract specific fields and collect the rest into a new object.\nconst { role = \"guest\", ...publicProfile } = user;\n\n// Here array destructuring grabs the first item and the remaining list.\nconst [firstTask, ...remainingTasks] = [\"Design\", \"Build\", \"Test\"];\n\nconsole.log(role, publicProfile);\nconsole.log(firstTask, remainingTasks);"
      },
      {
        "id": "immutable-object-update",
        "feature": "feature-category",
        "code": "// immutableObject.js\nconst state = {\n  user: { name: \"Alice\", theme: \"light\" },\n  notifications: 2,\n};\n\n// Here I copy both the top-level state and the nested user object.\nconst nextState = {\n  ...state,\n  user: {\n    ...state.user,\n    theme: \"dark\",\n  },\n};\n\n// Here the original state remains unchanged.\nconsole.log(state.user.theme);     // \"light\"\nconsole.log(nextState.user.theme); // \"dark\""
      },
      {
        "id": "immutable-array-crud",
        "feature": "feature-sort",
        "code": "// immutableArray.js\nconst todos = [\n  { id: 1, title: \"Write tests\", done: false },\n  { id: 2, title: \"Ship feature\", done: false },\n];\n\n// Here I add an item without mutating the original array.\nconst added = [...todos, { id: 3, title: \"Review PR\", done: false }];\n\n// Here I toggle one item immutably with map.\nconst toggled = added.map((todo) =>\n  todo.id === 1 ? { ...todo, done: !todo.done } : todo\n);\n\n// Here I remove an item immutably with filter.\nconst remaining = toggled.filter((todo) => todo.id !== 2);"
      }
    ]
  },
  {
    "id": "fundamentals-typescript",
    "type": "fundamental",
    "title": "TypeScript essentials",
    "difficulty": "TypeScript",
    "estimatedTime": "7 min",
    "intro": "TypeScript adds static type checking on top of JavaScript, catching bugs at compile time and documenting data contracts across components and APIs.",
    "keyPoints": [
      "Use interface for extendable object contracts and type for unions, primitives, and utility compositions.",
      "Discriminated unions let TypeScript narrow state safely inside switch or if blocks.",
      "Generics (<T>) preserve exact types in reusable functions, hooks, and API wrappers.",
      "Prefer unknown over any so you are forced to narrow before using an untrusted value."
    ],
    "followUps": [
      {
        "question": "When do you choose interface over type (or vice versa)?",
        "answer": "Both describe object shapes well, but interface supports declaration merging and extends cleanly for class/API contracts, while type is required for unions, intersections, mapped types, and primitives."
      },
      {
        "question": "Why are discriminated unions so effective for UI state?",
        "answer": "By tagging each state with a literal field like status: 'loading' | 'error' | 'success', TypeScript prevents impossible combinations like having both error and data at the same time."
      },
      {
        "question": "What is the difference between unknown and any?",
        "answer": "any disables type checking completely. unknown accepts any value, but TypeScript requires you to narrow its type (e.g. with typeof or a type guard) before accessing properties."
      }
    ],
    "codeSections": [
      {
        "id": "interface-vs-type",
        "feature": "feature-search",
        "code": "// interfaceVsType.ts\n// Here interface defines a reusable object contract.\ninterface User {\n  id: string;\n  name: string;\n}\n\n// Here an interface can extend another cleanly.\ninterface AdminUser extends User {\n  permissions: string[];\n}\n\n// Here type defines a union of literal values.\ntype Role = \"viewer\" | \"editor\" | \"admin\";"
      },
      {
        "id": "union-narrowing",
        "feature": "feature-category",
        "code": "// discriminatedUnion.ts\n// Here each branch has a distinct literal 'status' tag.\ntype RequestState<T> =\n  | { status: \"loading\" }\n  | { status: \"error\"; message: string }\n  | { status: \"success\"; data: T };\n\n// Here switch narrows the union so TypeScript knows exact fields.\nfunction renderState(state: RequestState<string[]>) {\n  switch (state.status) {\n    case \"loading\":\n      return \"Loading...\";\n    case \"error\":\n      return `Error: ${state.message}`;\n    case \"success\":\n      return `Loaded ${state.data.length} items`;\n  }\n}"
      },
      {
        "id": "generics-pattern",
        "feature": "feature-sort",
        "code": "// generics.ts\n// Here <T> keeps the exact item type instead of falling back to any.\nfunction getFirstItem<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\n// Here TypeScript infers number | undefined and string | undefined.\nconst firstNumber = getFirstItem([10, 20, 30]);\nconst firstName = getFirstItem([\"Alice\", \"Sam\"]);\n\n// Here a generic constraint ensures the object has an id field.\nfunction findById<T extends { id: string }>(items: T[], id: string) {\n  return items.find((item) => item.id === id);\n}"
      }
    ]
  },
  {
    "id": "fundamentals-big-o",
    "type": "fundamental",
    "title": "Big-O & Map/Set lookups",
    "difficulty": "JavaScript",
    "estimatedTime": "6 min",
    "intro": "Big-O notation describes how execution time or memory grows as input size scales. Switching from nested array loops to Map or Set lookups is one of the highest-impact performance improvements in interviews and real apps.",
    "keyPoints": [
      "O(1) is constant time (array index access, Map.get, Set.has).",
      "O(n) is linear time (a single pass over an array with a loop, map, or filter).",
      "O(n^2) is quadratic time (nested loops or calling .includes()/.find() inside a loop).",
      "Pre-indexing an array into a Set or Map turns O(n * m) lookups into O(n + m)."
    ],
    "followUps": [
      {
        "question": "How do you spot an accidental O(n^2) bottleneck in JavaScript?",
        "answer": "Look for array methods that scan linearly (like includes, indexOf, find, or filter) called inside another loop over a large list."
      },
      {
        "question": "When should you use a Map instead of a plain object {}?",
        "answer": "Use Map when keys are not strings (e.g. numbers or objects), when keys are added and deleted frequently, when you need reliable .size, or to avoid prototype key collisions."
      },
      {
        "question": "What is the tradeoff when replacing nested loops with a Set or Map?",
        "answer": "It is a space-time tradeoff: you use O(n) extra memory to store the Set or Map in exchange for reducing time complexity from O(n^2) down to O(n)."
      }
    ],
    "codeSections": [
      {
        "id": "nested-vs-set",
        "feature": "feature-search",
        "code": "// setLookup.js\n// Slow O(n * m): calling .includes() scans selectedIds on every product.\n// const active = products.filter((p) => selectedIds.includes(p.id));\n\n// Fast O(n + m): build a Set once for O(1) membership checks.\nfunction getSelectedProducts(products, selectedIds) {\n  const selectedSet = new Set(selectedIds);\n\n// Here Set.has() checks membership in constant time.\n  return products.filter((product) => selectedSet.has(product.id));\n}"
      },
      {
        "id": "map-index-lookup",
        "feature": "feature-category",
        "code": "// mapLookup.js\n// Here I index users by id once in O(n) time.\nfunction attachAuthors(posts, users) {\n  const usersById = new Map(users.map((user) => [user.id, user]));\n\n// Here each post resolves its author in O(1) instead of scanning users.\n  return posts.map((post) => ({\n    ...post,\n    author: usersById.get(post.authorId) ?? null,\n  }));\n}"
      },
      {
        "id": "frequency-map",
        "feature": "feature-sort",
        "code": "// frequencyCounter.js\n// Here I count occurrences in a single O(n) pass using Map.\nfunction countByCategory(items) {\n  const counts = new Map();\n\n  for (const item of items) {\n    const current = counts.get(item.category) ?? 0;\n    counts.set(item.category, current + 1);\n  }\n\n  return counts;\n}"
      }
    ]
  }
];
