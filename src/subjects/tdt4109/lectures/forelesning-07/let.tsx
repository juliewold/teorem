import { KodeOppgave } from "../../../../components/code-exercise/KodeOppgave";
import { Husk, ProvSelv, Tabell, VanligFeil } from "../shared/innhold";
import { Kode, KodeMedUtskrift } from "../shared/kode";
import { Metoder, Plasser, Utdrag } from "../shared/samlinger";
import { METODER, PROGRAM } from "./eksempler";
import { DOMENE } from "./oppgaver";

// Tema 7.6: find, rfind, index og count, og klipping ut fra et treff.
export function TemaLet() {
  return (
    <div className="itgk-tema">
      <p><code>in</code> svarer på <i>om</i> noe finnes i teksten. <code>find</code> svarer på <i>hvor</i>:</p>
      <KodeMedUtskrift kode={PROGRAM.finn} />
      <p>Finnes ikke teksten, gir <code>find</code> tallet −1. <code>index</code> leter på samme måte, men stopper programmet med ValueError.</p>
      <Tabell
        kolonner={["Du vil vite", "Bruk", "Når den ikke finnes"]}
        rader={[
          ["om den finnes", <code>"@" in s</code>, <code>False</code>],
          ["hvor den første er", <code>s.find("@")</code>, <code>-1</code>],
          ["hvor den siste er", <code>s.rfind("@")</code>, <code>-1</code>],
          ["hvor den første er, og den må finnes", <code>s.index("@")</code>, <code>ValueError</code>],
          ["hvor mange det er", <code>s.count("@")</code>, <code>0</code>],
        ]}
      />
      <p>Du kan lete etter flere tegn på en gang. Da er svaret plassen der treffet <i>starter</i>:</p>
      <Plasser uttrykk="'anananas'" />
      <Metoder navn="s" start={METODER.sok.start} kall={METODER.sok.kall} />

      <h3>Finn plassen, og klipp</h3>
      <p>Hva står foran krøllalfaen, og hva står bak? Finn plassen først, og bruk den i to utdrag:</p>
      <KodeMedUtskrift kode={PROGRAM.klippUt} />
      <Utdrag navn="s" uttrykk="'ida@skole.no'" utdrag={[":3", "4:"]} />
      <p><code>epost[:i]</code> stopper rett før krøllalfaen. <code>epost[i + 1:]</code> starter rett etter den. Uten <code>+ 1</code> hadde krøllalfaen blitt med.</p>
      <p>Med to treff kan du hente det som står imellom:</p>
      <KodeMedUtskrift kode={PROGRAM.mellom} />
      <p>Skal du ha filendelsen, er det det <i>siste</i> punktumet som gjelder:</p>
      <KodeMedUtskrift kode={PROGRAM.endelse} />

      <h3>Når det ikke finnes</h3>
      <p>−1 er også et gyldig plassnummer, nemlig det siste tegnet. Derfor får du ingen feilmelding her, bare feil svar:</p>
      <KodeMedUtskrift kode={PROGRAM.minusEn} />
      <p>Sjekk for −1 før du klipper:</p>
      <KodeMedUtskrift kode={PROGRAM.sjekkForst} />
      <VanligFeil><code>if s.find("@"):</code> er feil sjekk. −1 regnes som sant, og et treff på plass 0 regnes som usant. Skriv <code>if s.find("@") != -1:</code> eller <code>if "@" in s:</code>.</VanligFeil>
      <Husk><code>s[:i]</code> er det foran plass i. <code>s[i + 1:]</code> er det bak.</Husk>

      <h3>Skriv selv</h3>
      <p>Klipp ut domenet etter @-tegnet. Husk at find gir −1 når tegnet mangler.</p>
      <KodeOppgave oppgave={DOMENE} />
      <ProvSelv svar={<>
        <Plasser uttrykk="'to og to er 4'" />
        <KodeMedUtskrift kode={PROGRAM.prov4} />
      </>}>
        <p>Mellomrom teller også som tegn. Hva skrives ut?</p>
        <Kode kode={PROGRAM.prov4} />
      </ProvSelv>
    </div>
  );
}
