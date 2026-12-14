import type { ReactNode } from "react";
import { EksamenSide } from "./felles/eksamen-side";
import { EksamensBankEksamen, EksamensBankHub, EksamensBankTema } from "./felles/eksamensbank";
import { SETT_INFO } from "./felles/eksamenssett";
import type { EksamensSett } from "./felles/kort";
import { K24Oppgave1 } from "./k24/k24-oppgave-1";
import { K24Oppgave2 } from "./k24/k24-oppgave-2";
import { K24Oppgave3 } from "./k24/k24-oppgave-3";
import { K24Oppgave4 } from "./k24/k24-oppgave-4";
import { K24Oppgave5 } from "./k24/k24-oppgave-5";
import { H24Oppgave1 } from "./h24/h24-oppgave-1";
import { H24Oppgave2 } from "./h24/h24-oppgave-2";
import { H24Oppgave3 } from "./h24/h24-oppgave-3";
import { H24Oppgave4 } from "./h24/h24-oppgave-4";
import { H24Oppgave5 } from "./h24/h24-oppgave-5";
import { K25Oppgave1 } from "./k25/k25-oppgave-1";
import { K25Oppgave2 } from "./k25/k25-oppgave-2";
import { K25Oppgave3 } from "./k25/k25-oppgave-3";
import { K25Oppgave4 } from "./k25/k25-oppgave-4";
import { K25Oppgave5 } from "./k25/k25-oppgave-5";
import { H25Oppgave1 } from "./h25/h25-oppgave-1";
import { H25Oppgave2 } from "./h25/h25-oppgave-2";
import { H25Oppgave3 } from "./h25/h25-oppgave-3";
import { H25Oppgave4 } from "./h25/h25-oppgave-4";
import { H25Oppgave5 } from "./h25/h25-oppgave-5";
import { H25Oppgave6 } from "./h25/h25-oppgave-6";
import { H25Oppgave7 } from "./h25/h25-oppgave-7";
import { H25Oppgave8 } from "./h25/h25-oppgave-8";
import { K26Oppgave1 } from "./k26/k26-oppgave-1";
import { K26Oppgave2 } from "./k26/k26-oppgave-2";
import { K26Oppgave3 } from "./k26/k26-oppgave-3";
import { K26Oppgave4 } from "./k26/k26-oppgave-4";
import { K26Oppgave5 } from "./k26/k26-oppgave-5";
import { K26Oppgave6 } from "./k26/k26-oppgave-6";
import { K26Avvik } from "./k26/k26-avvik";

export { EKSAMENSBANK_KEY, EKSAMEN_SETT_LISTE, SETT_INFO } from "./felles/eksamenssett";


// Oppgavene i hvert sett, i rekkefølge. Hver oppgavegruppe har anker lik oppgaveAnker(sett, nummer).
function oppgaver(sett: EksamensSett): ReactNode {
  switch (sett) {
    case "K24": return <><K24Oppgave1 /><K24Oppgave2 /><K24Oppgave3 /><K24Oppgave4 /><K24Oppgave5 /></>;
    case "H24": return <><H24Oppgave1 /><H24Oppgave2 /><H24Oppgave3 /><H24Oppgave4 /><H24Oppgave5 /></>;
    case "K25": return <><K25Oppgave1 /><K25Oppgave2 /><K25Oppgave3 /><K25Oppgave4 /><K25Oppgave5 /></>;
    case "H25": return <><H25Oppgave1 /><H25Oppgave2 /><H25Oppgave3 /><H25Oppgave4 /><H25Oppgave5 /><H25Oppgave6 /><H25Oppgave7 /><H25Oppgave8 /></>;
    case "K26": return <><K26Oppgave1 /><K26Oppgave2 /><K26Oppgave3 /><K26Oppgave4 /><K26Oppgave5 /><K26Oppgave6 /></>;
  }
}

export function EksamenSettSide({ sett }: { sett: EksamensSett }) {
  return (
    <EksamenSide info={SETT_INFO[sett]} avvik={sett === "K26" ? <K26Avvik /> : undefined}>
      {oppgaver(sett)}
    </EksamenSide>
  );
}

// Eksamensbanken har tre sider: forsiden, «Øv etter eksamen» og «Øv etter tema».
export function EksamensBankRute({ seksjon }: { seksjon?: string }) {
  if (seksjon === "eksamen") return <EksamensBankEksamen />;
  if (seksjon === "tema") return <EksamensBankTema />;
  return <EksamensBankHub />;
}
