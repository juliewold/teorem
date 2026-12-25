import { NpPlayer } from "../../np-kompletthet/Avspiller";
import { EXAMPLE_NODES } from "../../np-kompletthet/eksempelgraf";
import { RoleGraph } from "../../np-kompletthet/RolleGraf";
import { VALID_STEPS, VERIFY_STEPS } from "./steg";

/** Checks a certificate for a short path. `validOnly` leaves out the certificate that fails. */
export function VerifyShortPathSimulation({ validOnly = false }: { validOnly?: boolean } = {}) {
  const steps = validOnly ? VERIFY_STEPS.slice(0, VALID_STEPS) : VERIFY_STEPS;
  return (
    <NpPlayer
      title="Verifisere et sertifikat for korteste sti"
      steps={steps}
      render={st => <RoleGraph nodes={EXAMPLE_NODES} edges={st.edges} nodeRole={{ "1": "u", "7": "v" }} aria="Graf G med sertifikatet markert. Grønne kanter er sjekket og godkjent." />}
    />
  );
}
