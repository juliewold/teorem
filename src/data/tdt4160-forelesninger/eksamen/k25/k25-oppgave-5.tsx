import { EksamenKort, Losning, OppgaveGruppe, Steg, Svarliste } from "../felles/kort";

// K25 oppgave 5: parallelle datamaskiner (20p). Løsningene følger løsningsforslaget (sensorveiledningen, versjon 2).

export function K25Oppgave5() {
  return (
    <OppgaveGruppe sett="K25" nummer={5} tittel="Parallelle datamaskiner">
      <EksamenKort
        sett="K25"
        del="5.1"
        tittel="Flynns taksonomi"
        poeng={5}
        bankId="k25-5.1"
        oppgave={<p>Forklar prinsippene bak Flynns taksonomi. Hvordan vil du klassifisere en grafikkprosessor i denne taksonomien? Begrunn svaret.</p>}
        finne={<p>Prinsippene i taksonomien og hvilken klasse en grafikkprosessor passer i.</p>}
        kildenote={<>Følger løsningsforslaget. Alle godt begrunnede svar gir uttelling.</>}
        steg={
          <Losning>
            <Steg tittel="Prinsippet" hvorfor="Flynn deler datamaskiner etter antall instruksjonsstrømmer og datastrømmer.">
              <p>Single/Multiple Datastrøm(mer) og Single/Multiple Instruksjonsstrøm(mer) gir fire klasser: SISD, SIMD, MISD og MIMD.</p>
            </Steg>
            <Steg tittel="Grafikkprosessoren" hvorfor="Hver instruksjonsstrøm styrer mange datastrømmer på samme tid.">
              <p>En grafikkprosessor er vanligvis <strong>SIMD</strong>: én instruksjon brukes på mange dataelementer samtidig.</p>
            </Steg>
          </Losning>
        }
        svar={<p>Flynns taksonomi deler datamaskiner etter antall instruksjonsstrømmer og datastrømmer: SISD, SIMD, MISD og MIMD. En grafikkprosessor klassifiseres som SIMD.</p>}
      />

      <EksamenKort
        sett="K25"
        del="5.2"
        tittel="Utfordring i flerkjerneprosessorer"
        poeng={5}
        bankId="k25-5.2"
        oppgave={<p>Nevn en sentral utfordring som oppstår i flerkjerneprosessorer og forklar kort hvordan den løses.</p>}
        finne={<p>En utfordring som bare oppstår fordi flere kjerner deler data, og hvordan den løses.</p>}
        kildenote={<>Følger løsningsforslaget. De typiske utfordringene er synkronisering, hurtigbufferkoherens og minnekonsistens.</>}
        steg={
          <Losning>
            <Steg tittel="Hurtigbufferkoherens" hvorfor="To kjerner kan ha ulike kopier av samme blokk i sine hurtigbuffer.">
              <p>Løses med en koherensprotokoll, som passer på at bare én prosessor kan skrive til en blokk om gangen.</p>
            </Steg>
            <Steg tittel="Synkronisering og konsistens" hvorfor="Kjerner må kunne koordinere seg, og de må være enige om rekkefølgen av operasjoner.">
              <p>Synkroniseringsprimitiver, for eksempel test-and-set, og minnekonsistensprotokoller, som gir regler for lovlige rekkefølger av operasjoner på tvers av kjerner.</p>
            </Steg>
          </Losning>
        }
        svar={<p>En sentral utfordring er hurtigbufferkoherens: kjerner kan ha ulike kopier av samme data. Den løses med en koherensprotokoll som sikrer at bare én prosessor skriver til en blokk om gangen.</p>}
      />

      <EksamenKort
        sett="K25"
        del="5.3"
        tittel="Heterogene datamaskiner"
        poeng={5}
        bankId="k25-5.3"
        oppgave={<p>Hva er en heterogen datamaskin? Hvorfor er dagens datamaskiner heterogene?</p>}
        finne={<p>Hva en heterogen datamaskin er, og hvorfor dagens datamaskiner er det.</p>}
        kildenote={<>Følger løsningsforslaget. Alle godt faglig begrunnede svar gir uttelling.</>}
        steg={
          <Losning>
            <Steg tittel="Hva det er" hvorfor="En heterogen datamaskin har prosesseringselementer med ulike egenskaper.">
              <p>CPUer, GPUer og domenespesifikke akseleratorer (DSAer) i samme maskin.</p>
            </Steg>
            <Steg tittel="Hvorfor" hvorfor="Fremgangen i CPU-ytelse fra produksjonsteknologi har stoppet opp, så vi må finne andre måter å øke ytelsen på.">
              <p>CPUer er generelle, og det er kostbart. Derfor legges spesialiserte akseleratorer til for vanlige oppgaver. Akseleratorene gjør det de er gode til, og CPUen tar resten.</p>
            </Steg>
          </Losning>
        }
        svar={<p>En heterogen datamaskin har prosesseringselementer med ulike egenskaper, for eksempel CPUer, GPUer og DSAer. Dagens datamaskiner er heterogene fordi CPU-ytelsen øker mindre, og akseleratorer gir mer ytelse til spesialiserte oppgaver.</p>}
      />

      <EksamenKort
        sett="K25"
        del="5.4"
        tittel="Strategier i domenespesifikke akseleratorer"
        poeng={5}
        bankId="k25-5.4"
        oppgave={<p>Forklar to strategier som brukes til å oppnå høy effektivitet i Domene-Spesifikke Akseleratorer (DSAer).</p>}
        finne={<p>To strategier som gir høy effektivitet, og hvorfor de virker.</p>}
        kildenote={<>Følger løsningsforslaget. Det holder å forklare to av disse fem strategiene: tilpass minnesystemet til domenet, bruk spart ressurs på forenklet instruksjonsbehandling til ALUer og minner, tilpass arkitekturen til parallellismen i domenet, ikke bruk flere bit enn nødvendig, og bruk domenespesifikke språk.</>}
        steg={
          <Losning>
            <Steg tittel="Strategi 1: tilpass minnet" hvorfor="Mange domener har et mønster i tilgangene til data, så minnet kan tilpasses det.">
              <p>For eksempel strømmelesing av store datamengder med egne buffere i stedet for generelle hurtigbuffere.</p>
            </Steg>
            <Steg tittel="Strategi 2: tilpass datatypene" hvorfor="Hver bit koster energi og areal.">
              <p>Bruk ikke flere bit i datatypen enn nødvendig. Det gir mindre og raskere ALUer og minner.</p>
            </Steg>
          </Losning>
        }
        svar={
          <Svarliste rader={[
            { felt: "Strategi 1", verdi: "tilpass minnesystemet til domenet" },
            { felt: "Strategi 2", verdi: "ikke bruk flere bit enn nødvendig" },
          ]} />
        }
      />
    </OppgaveGruppe>
  );
}
