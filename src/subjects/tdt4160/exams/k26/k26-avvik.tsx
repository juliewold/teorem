import "../felles/eksamen.css";

// Avvik fra det offisielle løsningsforslaget for K26. Det står i siden, slik at studenten ser det før oppgavene.
export function K26Avvik() {
  return (
      <aside className="eks-avvik" aria-label="Avvik fra løsningsforslaget">
        <h2>Avvik fra det offisielle løsningsforslaget</h2>
        <ul>
          <li>
            <strong>Oppgave 5.4:</strong> Løsningsforslaget sier at bne har en databrukfare på x6, som forwarding løser. Det er ingen fare der: x6 er skrevet før bne leser den.
            Tallet 35 er riktig, men begrunnelsen i løsningsforslaget er feil.
          </li>
          <li>
            <strong>Oppgave 1.2 og 1.3:</strong> Løsningsforslaget sier at opcode står på referansekortet. Kortet viser bitposisjonene i formatene, men ikke opcode-verdiene.
            Opcode står i tabellen i oppgaven.
          </li>
          <li>
            <strong>Oppgave 1.1:</strong> Tabellen i oppgaven har funct7 = 0110000 for sub. Standard RISC-V har 0100000. Løsningsforslaget følger tabellen, og det gjør vi også.
          </li>
          <li>
            <strong>Oppgave 6:</strong> Latensene er regnet kumulativt, slik at en L2-treff koster 2 + 15 sykler. Oppgaven sier ikke dette eksplisitt, så vi skriver det ut.
          </li>
        </ul>
      </aside>
  );
}
