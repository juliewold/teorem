// Deterministic grading of typed running times, done entirely in the browser.
// An answer is the notation (Θ, O or Ω) plus an expression that is expanded to a sum of
// products, so that "n*n", "n²" and "n^2" or "V+E" and "E+V" compare as equal.

export type Notation = "Θ" | "O" | "Ω";

export type GradeResult = {
  correct: boolean;
  reason: "correct" | "empty" | "missing-notation" | "wrong-notation" | "wrong-expression";
  message: string;
};

const notationMeaning: Record<Notation, string> = {
  "Θ": "stram grense",
  O: "øvre grense",
  "Ω": "nedre grense",
};

const preprocess = (raw: string) =>
  raw
    .replace(/\$/g, "")
    .replace(/\*\*/g, "^")
    .replace(/\[/g, "(")
    .replace(/\]/g, ")")
    .replace(/\\(left|right|quad|[,;:!])/g, "")
    .replace(/[{}]/g, "")
    .replace(/\\[Tt]heta/g, "Θ")
    .replace(/\\[Oo]mega/g, "Ω")
    .replace(/\\(cdot|times)/g, "*")
    .replace(/\\(lg|log)/g, " lg ")
    .replace(/\\min/g, "min")
    .replace(/\\alpha/g, "alpha")
    .replace(/\\deg/g, "deg")
    .replace(/\\[lr]vert/g, "|")
    .replace(/[θϑϴ]/g, "Θ")
    .replace(/ω/g, "Ω")
    .replace(/α|alfa/gi, "alpha")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/[·×∙⋅]/g, "*")
    .replace(/⁺/g, "+")
    .replace(/₂/g, "2")
    .replace(/deg\s*\^?\s*\+\s*\(/g, "degplus(")
    .replace(/(utgrad|outdegree|outdeg|grad)\s*\(/gi, "deg(")
    // The flow value |f*|, the oracle time T(V,E) and the path weight w(p) count as one variable.
    .replace(/\|\s*f\s*\^?\s*\*?\s*\|/gi, "f")
    .replace(/f\s*\^\s*\*/gi, "f")
    .replace(/f\s*\*(?=\s*([)+]|$))/gi, "f")
    .replace(/t\s*\(\s*v\s*,\s*e\s*\)/gi, "t")
    .replace(/w\s*\(\s*p\s*\)/gi, "w")
    .trim()
    .replace(/\.$/, "");

/** Edit distance, used to forgive small typos in the name of the notation. */
const distance = (a: string, b: string) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
};

const splitNotation = (raw: string): { notation: Notation; rest: string } | null => {
  const text = preprocess(raw).replace(/^(big|stor)[\s-]*/i, "");
  const symbol = /^([ΘΩ])/.exec(text);
  if (symbol) return { notation: symbol[1] as Notation, rest: text.slice(1) };

  const word = /^([A-Za-z]+)/.exec(text)?.[1];
  if (!word) return null;
  const rest = text.slice(word.length);
  const name = word.toLowerCase();
  if (name === "o" || name === "oh" || name === "ordo") return { notation: "O", rest };
  if (name.length >= 3 && distance(name, "theta") <= 2) return { notation: "Θ", rest };
  if (name.length >= 3 && distance(name, "omega") <= 2) return { notation: "Ω", rest };
  return null;
};

const compact = (rest: string) => {
  const text = rest.replace(/\s+/g, "").replace(/log_?2/gi, "lg").replace(/log|ln/gi, "lg").toLowerCase();
  // Forgive a missing or extra closing parenthesis at the end.
  const missing = text.split("(").length - text.split(")").length;
  if (missing > 0) return text + ")".repeat(missing);
  return missing < 0 ? text.replace(new RegExp(`\\){${-missing}}$`), "") : text;
};

// A product is a map from factor to exponent. A sum is a map from product key to product.
type Product = Record<string, number>;
type Sum = Map<string, Product>;

const keyOf = (product: Product) =>
  Object.keys(product).sort().map((factor) => `${factor}^${product[factor]}`).join("*");
const sumOf = (...products: Product[]): Sum => new Map(products.map((p) => [keyOf(p), p]));
const one = () => sumOf({});
const factorSum = (name: string, exponent = 1) => sumOf({ [name]: exponent });

const multiply = (a: Sum, b: Sum): Sum => {
  const products: Product[] = [];
  for (const left of a.values()) {
    for (const right of b.values()) {
      const product = { ...left };
      for (const [factor, exponent] of Object.entries(right)) product[factor] = (product[factor] ?? 0) + exponent;
      products.push(product);
    }
  }
  if (products.length > 200) throw new Error("Expression too large");
  return sumOf(...products);
};

const power = (base: Sum, exponent: number) => {
  if (exponent > 10) throw new Error("Exponent too large");
  let result = one();
  for (let i = 0; i < exponent; i++) result = multiply(result, base);
  return result;
};

/** Drops terms that another term always dominates, then returns a stable text form. */
const canonical = (sum: Sum) => {
  const terms = [...sum.entries()];
  const dominated = (key: string, product: Product) =>
    terms.some(([otherKey, other]) =>
      otherKey !== key && Object.entries(product).every(([factor, exponent]) => exponent <= (other[factor] ?? 0)),
    );
  return terms.filter(([key, product]) => !dominated(key, product)).map(([key]) => key || "1").sort().join("+");
};

const parseExpression = (text: string): string | null => {
  const tokens = text.match(/degplus|alpha|min|deg|lg|\d+|[a-z]|[+*^(),]|./g) ?? [];
  let position = 0;
  const peek = () => tokens[position];
  const next = () => tokens[position++];
  const expect = (token: string) => {
    if (next() !== token) throw new Error(`Expected ${token}`);
  };
  const isNumber = (token: string | undefined) => /^\d+$/.test(token ?? "");
  const startsFactor = (token: string | undefined) =>
    token !== undefined && /^(degplus|alpha|min|deg|lg|\d+|[a-z]|\()$/.test(token);

  const expression = (): Sum => {
    let result = term();
    while (peek() === "+") {
      next();
      result = sumOf(...result.values(), ...term().values());
    }
    return result;
  };

  const term = (): Sum => {
    let result = factor();
    while (peek() === "*" || startsFactor(peek())) {
      if (peek() === "*") next();
      result = multiply(result, factor());
    }
    return result;
  };

  const factor = (): Sum => {
    const first = peek();
    const base = primary();
    if (peek() !== "^") return base;
    next();
    const exponent = next();
    if (isNumber(exponent)) return power(base, Number(exponent));
    if (isNumber(first) && /^[a-z]$/.test(exponent ?? "")) return factorSum(`${first}^${exponent}`);
    throw new Error("Unsupported exponent");
  };

  const argumentsInParentheses = () => {
    expect("(");
    const args = [canonical(expression())];
    while (peek() === ",") {
      next();
      args.push(canonical(expression()));
    }
    expect(")");
    return args;
  };

  const primary = (): Sum => {
    const token = next();
    if (token === undefined) throw new Error("Unexpected end");
    if (isNumber(token)) return one(); // Constant factors do not matter asymptotically.
    if (token === "(") {
      const inner = expression();
      expect(")");
      return inner;
    }
    if (token === "lg") {
      let exponent = 1;
      if (peek() === "^") {
        next();
        exponent = Number(next());
        if (!Number.isInteger(exponent)) throw new Error("Unsupported exponent");
      }
      const argument = peek() === "(" ? argumentsInParentheses().join(",") : canonical(factor());
      return factorSum(`lg(${argument})`, exponent);
    }
    if (token === "min") return factorSum(`min(${argumentsInParentheses().sort().join(",")})`);
    if ((token === "alpha" || token === "deg" || token === "degplus") && peek() === "(") {
      return factorSum(`${token}(${argumentsInParentheses().join(",")})`);
    }
    if (token === "alpha" || /^[a-z]$/.test(token)) return factorSum(token);
    throw new Error(`Unknown symbol ${token}`);
  };

  try {
    const result = expression();
    return position === tokens.length ? canonical(result) : null;
  } catch {
    return null;
  }
};

/** True for answers written with Θ, O or Ω, which are the ones that can be typed and graded. */
export const isAsymptoticAnswer = (answer: string) => {
  const parts = splitNotation(answer);
  return parts !== null && parts.rest.trim().startsWith("(");
};

/** `alsoAccepted` holds other forms that are equal under the assumptions stated in the question. */
export const gradeRuntimeAnswer = (input: string, expected: string, alsoAccepted: readonly string[] = []): GradeResult => {
  if (!input.trim()) return { correct: false, reason: "empty", message: "Ikke besvart." };

  const wanted = splitNotation(expected);
  if (!wanted) return { correct: false, reason: "wrong-expression", message: "Kan ikke rettes automatisk." };

  const given = splitNotation(input);
  if (!given) {
    return { correct: false, reason: "missing-notation", message: "Mangler notasjon. Skriv Θ, O eller Ω foran." };
  }
  if (given.notation !== wanted.notation) {
    return {
      correct: false,
      reason: "wrong-notation",
      message: `Feil notasjon: her spørres det etter ${wanted.notation} (${notationMeaning[wanted.notation]}).`,
    };
  }

  const equal = [expected, ...alsoAccepted].some((answer) => {
    const wantedText = compact(splitNotation(answer)?.rest ?? "");
    let givenText = compact(given.rest);
    // Short forms are only read this way when the answer asks for that symbol.
    if (wantedText.includes("alpha") && !givenText.includes("alpha")) givenText = givenText.replace(/a\(/g, "alpha(");
    if (wantedText.includes("degplus")) givenText = givenText.replace(/deg\(/g, "degplus(");
    const givenForm = parseExpression(givenText);
    const wantedForm = parseExpression(wantedText);
    return givenForm !== null && wantedForm !== null ? givenForm === wantedForm : givenText === wantedText;
  });

  return equal
    ? { correct: true, reason: "correct", message: "Riktig." }
    : { correct: false, reason: "wrong-expression", message: "Uttrykket stemmer ikke." };
};
