import type { Kodeoppgave } from "../../../../components/code-exercise/types";

/** Tema 12.2: binærsøk med en løkke. Eksempelet viser løsningen for en annen liste, så du må skrive den selv. */
export const BINAER_SOK: Kodeoppgave = {
  id: "f11-binaer-sok",
  tittel: "Binærsøk i en sortert liste",
  oppgave: "Skriv funksjonen `finn(tall, maal)`. Listen er sortert. Funksjonen skal returnere plassen til `maal`, eller `-1` hvis tallet ikke finnes. Bruk `lav` og `hoy`, og halver området i hver runde.",
  startkode: `def finn(tall, maal):
    # Skriv koden din her.
    return -1`,
  tester: [
    { kall: "finn([3, 8, 12, 17, 23, 31, 40], 31)", forventet: "5" },
    { kall: "finn([3, 8, 12, 17, 23, 31, 40], 10)", forventet: "-1" },
    { kall: "finn([], 4)", forventet: "-1" },
  ],
  hint: [
    "Start med lav = 0 og hoy = len(tall) - 1. Gjenta så lenge lav <= hoy.",
    "midt = (lav + hoy) // 2. Er tall[midt] mindre enn maal, flyttes lav til midt + 1. Ellers flyttes hoy til midt - 1.",
  ],
  losning: `def finn(tall, maal):
    lav = 0
    hoy = len(tall) - 1
    while lav <= hoy:
        midt = (lav + hoy) // 2
        if tall[midt] == maal:
            return midt
        if tall[midt] < maal:
            lav = midt + 1
        else:
            hoy = midt - 1
    return -1`,
};

/** Tema 12.6: summen av en liste, med rekursjon. Svaret på resten er det funksjonen skal regne ut for den. */
export const SUMMER: Kodeoppgave = {
  id: "f11-summer",
  tittel: "Summen av en liste, med rekursjon",
  oppgave: "Skriv funksjonen `summer(tall)`, som legger sammen tallene i en liste. Løs den med rekursjon: grunntilfellet er en tom liste, og det rekursive kallet får resten av listen.",
  startkode: `def summer(tall):
    # Skriv koden din her.
    return 0`,
  tester: [
    { kall: "summer([4, 7, 2])", forventet: "13" },
    { kall: "summer([5])", forventet: "5" },
    { kall: "summer([])", forventet: "0" },
  ],
  hint: [
    "Summen av en tom liste er 0. Det er grunntilfellet, og det skal stå først.",
    "Ellers: tall[0] + summer(tall[1:]). Husk return foran.",
  ],
  losning: `def summer(tall):
    if len(tall) == 0:
        return 0
    return tall[0] + summer(tall[1:])`,
};

/** Tema 12.8: det største tallet i lister inni lister. Hver liste får sitt eget kall, og svaret fra den indre listen brukes i den ytre. */
export const STORST_NOSTET: Kodeoppgave = {
  id: "f11-storst-nostet",
  tittel: "Største tall i nøstede lister",
  oppgave: "Skriv funksjonen `storst_nostet(ting)`. Listen kan ha tall og andre lister inni seg, på alle nivåer. Funksjonen skal returnere det største tallet, eller `None` hvis det ikke finnes noe tall. Bruk `isinstance(x, list)` for å sjekke om et element er en liste, og la funksjonen kalle seg selv for den indre listen.",
  startkode: `def storst_nostet(ting):
    # Skriv koden din her.
    return None`,
  tester: [
    { kall: "storst_nostet([2, [3, [4]], 5])", forventet: "5" },
    { kall: "storst_nostet([[1], [7, [3]]])", forventet: "7" },
    { kall: "storst_nostet([[-2], [-9, [-4]]])", forventet: "-2" },
    { kall: "storst_nostet([])", forventet: "None" },
  ],
  hint: [
    "Gå gjennom elementene med en for-løkke. Er x en liste, bruk storst_nostet(x) til å finne det største der. Ellers er verdien x selv.",
    "Behold det største til nå i st. Begynn med None, og hopp over None-verdier fra tomme lister.",
  ],
  losning: `def storst_nostet(ting):
    st = None
    for x in ting:
        if isinstance(x, list):
            verdi = storst_nostet(x)
        else:
            verdi = x
        if verdi is not None and (st is None or verdi > st):
            st = verdi
    return st`,
};

/** Tema 12.12: sjekk om en funksjon vokser mellom to nabopunkter. Speiler eksempelet med synkende funksjon. */
export const VOKSER: Kodeoppgave = {
  id: "f11-vokser",
  tittel: "Vokser funksjonen?",
  oppgave: "Skriv funksjonen `vokser(f, x_verdier)`. `f` er en funksjon som tar inn ett tall. Den skal returnere `True` hvis `f(x)` er større i hvert punkt enn i det forrige, og `False` ellers. Sammenlign naboer, og la løkken stoppe ett hakk før slutten.",
  startkode: `def vokser(f, x_verdier):
    # Skriv koden din her.
    return True`,
  tester: [
    { kall: "vokser(lambda x: 2 * x, [0, 1, 2, 3])", forventet: "True" },
    { kall: "vokser(lambda x: x ** 2 - 4 * x, [0, 1, 2, 3])", forventet: "False" },
    { kall: "vokser(lambda x: -x, [1, 2, 3])", forventet: "False" },
  ],
  hint: [
    "Gå gjennom x-verdiene med range(len(x_verdier) - 1). Sammenlign f(x_verdier[i + 1]) med f(x_verdier[i]).",
    "Er neste verdi ikke større, returner False med en gang. Kommer løkken til slutten, returner True.",
  ],
  losning: `def vokser(f, x_verdier):
    for i in range(len(x_verdier) - 1):
        if f(x_verdier[i + 1]) <= f(x_verdier[i]):
            return False
    return True`,
};
