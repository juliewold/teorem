// random i tolken. Tallene trekkes med samme metode som i Python (MT19937), så random.seed(1) gir de samme trekningene
// her som på maskinen til leseren. Uten seed starter hver kjøring likt, og da må siden si at svaret varierer.

import { elementer, INGEN, int, float, PythonFeil, somFloat, somInt, TYPE_TEKST, type Verdi } from "./python.ts";

const N = 624;

class Trekker {
  private readonly mt = new Uint32Array(N);
  private plass = N;

  constructor(start: bigint) {
    const nokkel: number[] = [];
    for (let rest = start < 0n ? -start : start; rest > 0n || nokkel.length === 0; rest >>= 32n) nokkel.push(Number(rest & 0xffffffffn));
    const { mt } = this;
    mt[0] = 19650218;
    for (let i = 1; i < N; i++) mt[i] = Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i;
    let i = 1;
    let j = 0;
    const neste = () => { if (++i >= N) { mt[0] = mt[N - 1]; i = 1; } };
    for (let k = Math.max(N, nokkel.length); k > 0; k--) {
      mt[i] = (mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1664525)) + nokkel[j] + j;
      neste();
      if (++j >= nokkel.length) j = 0;
    }
    for (let k = N - 1; k > 0; k--) {
      mt[i] = (mt[i] ^ Math.imul(mt[i - 1] ^ (mt[i - 1] >>> 30), 1566083941)) - i;
      neste();
    }
    mt[0] = 0x80000000;
  }

  private bits(): number {
    const { mt } = this;
    if (this.plass >= N) {
      for (let k = 0; k < N; k++) {
        const y = (mt[k] & 0x80000000) | (mt[(k + 1) % N] & 0x7fffffff);
        mt[k] = mt[(k + 397) % N] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0);
      }
      this.plass = 0;
    }
    let y = mt[this.plass++];
    y ^= y >>> 11;
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    return (y ^ (y >>> 18)) >>> 0;
  }

  /** Et heltall fra og med 0, til n. */
  under(n: number): number {
    const flytt = 32 - n.toString(2).length;
    let r = this.bits() >>> flytt;
    while (r >= n) r = this.bits() >>> flytt;
    return r;
  }

  /** Et desimaltall fra og med 0, til 1. */
  andel(): number {
    const a = this.bits() >>> 5;
    return (a * 67108864 + (this.bits() >>> 6)) / 9007199254740992;
  }
}

/** Funksjonene i random. `trekker` lages på nytt av seed. */
export class Tilfeldig {
  private trekker = new Trekker(0n);

  kall(navn: string, args: Verdi[]): Verdi {
    const heltall = (v: Verdi) => {
      if (v?.type !== "int") throw new PythonFeil("TypeError", `'${v?.type}' object cannot be interpreted as an integer`, `random.${navn}() trenger heltall.`);
      return Number(somInt(v));
    };
    const rekke = () => {
      if (!["list", "tuple", "str", "range"].includes(args[0]?.type)) throw new PythonFeil("TypeError", `'${args[0]?.type}' object is not a sequence`, `random.${navn}() trenger noe med rekkefølge, for eksempel en liste. Den fikk ${TYPE_TEKST[args[0]?.type]}.`);
      return elementer(args[0]);
    };
    switch (navn) {
      case "seed":
        this.trekker = new Trekker(BigInt(heltall(args[0])));
        return INGEN;
      case "random": return float(this.trekker.andel());
      case "uniform": {
        const [a, b] = args.map(somFloat);
        return float(a + (b - a) * this.trekker.andel());
      }
      case "randint": case "randrange": {
        const n = args.map(heltall);
        const [fra, til] = n.length === 1 ? [0, n[0]] : [n[0], navn === "randint" ? n[1] + 1 : n[1]];
        if (til <= fra) throw new PythonFeil("ValueError", `empty range in ${navn}(${n.join(", ")})`, "Det finnes ingen tall å trekke mellom.");
        const steg = n[2] ?? 1;
        return int(BigInt(fra + steg * this.trekker.under(Math.ceil((til - fra) / steg))));
      }
      case "choice": {
        const v = rekke();
        if (v.length === 0) throw new PythonFeil("IndexError", "Cannot choose from an empty sequence", "Det er ingenting å velge mellom.");
        return v[this.trekker.under(v.length)];
      }
      case "shuffle": {
        const v = args[0];
        if (v?.type !== "list") throw new PythonFeil("TypeError", `'${v?.type}' object does not support item assignment`, "random.shuffle() bytter om i selve listen, så den må få en liste.");
        for (let i = v.v.length - 1; i > 0; i--) {
          const j = this.trekker.under(i + 1);
          [v.v[i], v.v[j]] = [v.v[j], v.v[i]];
        }
        return INGEN;
      }
      case "sample": {
        const rest = [...rekke()];
        const k = heltall(args[1]);
        if (k < 0 || k > rest.length) throw new PythonFeil("ValueError", "Sample larger than population or is negative", `Det er bare ${rest.length} å trekke fra, og ingen kan trekkes to ganger.`);
        // Python velger en annen fremgangsmåte når det er mange å trekke fra. Den husker plassene som er brukt.
        const grense = 21 + (k > 5 ? 4 ** Math.ceil(Math.log(k * 3) / Math.log(4)) : 0);
        if (rest.length > grense) {
          const brukt = new Set<number>();
          while (brukt.size < k) brukt.add(this.trekker.under(rest.length));
          return { type: "list", v: [...brukt].map(i => rest[i]) };
        }
        return { type: "list", v: Array.from({ length: k }, (_, i) => {
          const j = this.trekker.under(rest.length - i);
          const valgt = rest[j];
          rest[j] = rest[rest.length - i - 1];
          return valgt;
        }) };
      }
      default: throw new PythonFeil("Vises ikke", `random.${navn}`, `random.${navn} er ikke tatt med her.`);
    }
  }
}
