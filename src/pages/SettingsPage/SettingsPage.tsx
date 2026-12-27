import { Button } from "../../components/ui/Button/Button";
import { buttonClass } from "../../components/ui/Button/buttonClass";
import "./SettingsPage.css";
import { useTheme } from "../../hooks/useTheme";
import { useContext, useRef, useState, type SyntheticEvent } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { deleteOwnAccount, deleteOwnAccountAfterGoogleSignIn, finishDeletedAccountSession } from "../../services/account/accountDeletionService";
import { clearGoogleReauth, hasConfirmedGoogleReauth, startGoogleReauthentication } from "../../services/auth/googleSignInService";
import { hasPasswordLogin } from "../../services/auth/googleSignInRules";
import { buildAccountExport, downloadAccountExport } from "../../services/account/accountDataExportService";
import { removeDrafts } from "../../services/notes/privateNoteDrafts";
import { clearYoutubeChoice, getYoutubeChoice, type YoutubeChoice } from "../../services/media/youtubeConsent";
import { PurchaseHistory } from "./PurchaseHistory";

export const SettingsPage = () => {
  const { dark, toggleTheme } = useTheme();
  const { user } = useContext(AuthContext);
  const [exporting, setExporting] = useState(false);
  const [youtubeChoice, setYoutubeChoice] = useState<YoutubeChoice | null>(getYoutubeChoice);
  const [exportError, setExportError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [deleted, setDeleted] = useState(false);
  const inFlight = useRef(false);
  // Accounts that only sign in with Google have no password to confirm deletion with.
  const hasPassword = hasPasswordLogin(user?.identities);
  // Shown only after a confirmed Google re-authentication of this account (see GoogleReauthReturn).
  // Derived during render; the confirmation expires after four minutes.
  const googleConfirmed = user !== null && !hasPassword && hasConfirmedGoogleReauth(user.id);
  const dialogOpen = confirming || googleConfirmed;

  const cancelDeletion = () => {
    clearGoogleReauth();
    setConfirming(false);
    setConfirmation("");
    setPassword("");
    setError("");
  };

  const handleGoogleReauthentication = async () => {
    setError("");
    if (!user) return;
    const problem = await startGoogleReauthentication(window.location.origin, user.id);
    if (problem) setError(problem);
  };

  const handleExport = async () => {
    if (!user || exporting) return;
    setExporting(true);
    setExportError("");
    try {
      downloadAccountExport(await buildAccountExport(user));
    } catch (problem) {
      setExportError(problem instanceof Error ? problem.message : "Eksporten kunne ikke lages. Prøv igjen senere.");
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current || !user || confirmation !== "SLETT") return;
    if (hasPassword ? !password : !googleConfirmed) return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    // Remove the password from component state as soon as it has been submitted.
    const submittedPassword = password;
    setPassword("");
    try {
      if (hasPassword) await deleteOwnAccount(submittedPassword, user.id);
      else await deleteOwnAccountAfterGoogleSignIn(user.id);
      clearGoogleReauth();
      setDeleted(true);
      removeDrafts(user.id);
      const cleared = await finishDeletedAccountSession();
      if (cleared) {
        // Unmount authenticated views and clear in-memory personal state.
        window.location.replace(`${import.meta.env.BASE_URL}#/logg-inn?accountDeleted=1`);
      } else {
        setError("Kontoen er slettet, men nettleserdata kunne ikke tømmes helt. Lukk alle Teorem-faner og slett nettsteddata i nettleseren.");
      }
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Slettingen kunne ikke bekreftes. Kontakt ansvarlig.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };
  return (
    <main className="page-container settings-page">
      <p className="page-label">Konto</p>

      <h1>Innstillinger</h1>

      <p className="page-description">
        Tilpass nettsiden og administrer kontoinnstillingene dine.
      </p>

      <div className="settings-sections">
        <section className="ui-panel settings-card">
          <h2>Utseende</h2>

          <div className="setting-row">
            <div>
              <h3>Mørk modus</h3>
              <p>Bytt mellom lyst og mørkt tema.</p>
            </div>

            <Button variant="quiet" onClick={toggleTheme} aria-pressed={dark}>
              {dark ? "Bruk lyst tema" : "Bruk mørkt tema"}
            </Button>
          </div>
        </section>

        <section className="ui-panel settings-card">
          <h2>Profil</h2>

          <div className="setting-row">
            <div>
              <h3>Profilinformasjon</h3>
              <p>Endre brukernavn og annen profilinformasjon.</p>
            </div>

            <a className={buttonClass("quiet")} href="#/profil">
              Gå til profil
            </a>
          </div>
        </section>

        <section className="ui-panel settings-card">
          <h2>Konto</h2>

          <div className="setting-row">
            <div>
              <h3>Passord</h3>
              <p>Oppdater passordet til kontoen din.</p>
            </div>

            <a className={buttonClass("quiet")} href="#/oppdater-passord">
              Endre passord
            </a>
          </div>
        </section>

        <PurchaseHistory />

        <section className="ui-panel settings-card" aria-labelledby="my-data-title">
          <h2 id="my-data-title">Dine data</h2>
          <p>
            Last ned opplysningene som er knyttet til kontoen din: profil, favoritter, fremdrift, fagvalg,
            oppgave- og eksamensfremdrift og øvingshistorikk, som én JSON-fil.
          </p>
          {user ? (
            <div className="setting-row">
              <Button variant="quiet" onClick={handleExport} disabled={exporting}>
                {exporting ? "Lager fil…" : "Last ned mine data"}
              </Button>
            </div>
          ) : (
            <a href="#/logg-inn">Logg inn for å laste ned dataene dine</a>
          )}
          {exportError && <p role="alert">{exportError}</p>}
          <p><a href="#/personvern">Les personvernerklæringen</a></p>
        </section>

        <section className="ui-panel settings-card" aria-labelledby="youtube-title">
          <h2 id="youtube-title">YouTube-videoer</h2>
          {youtubeChoice === "granted" ? (
            <p>Du har godtatt at YouTube kan sette informasjonskapsler og behandle IP-adressen din når videoene spilles av.</p>
          ) : youtubeChoice === "declined" ? (
            <p>Du har sagt nei til å vise YouTube-videoer. Videosidene viser bare lenker til YouTube.</p>
          ) : (
            <p>Du har ikke tatt stilling ennå. Du får spørsmålet første gang du åpner en videoside.</p>
          )}
          {youtubeChoice !== null && (
            <Button
              variant="quiet"
              onClick={() => {
                clearYoutubeChoice();
                setYoutubeChoice(null);
              }}
            >
              Tilbakestill valget
            </Button>
          )}
        </section>

        {import.meta.env.VITE_ACCOUNT_DELETION_ENABLED === "true" && <section className="ui-panel settings-card account-deletion" aria-labelledby="delete-account-title">
          <h2 id="delete-account-title">Slett konto</h2>
          <p>Kontoen, profilen, favorittene, fagvalgene og den personlige fremdriften slettes permanent. Felles notater, PDF-er, bilder og eksamensfiler bevares.</p>
          <p>Sikkerhetskopier og sikkerhetslogger kan beholdes i en begrenset periode. Nedlastede filer og data i andre nettlesere slettes ikke automatisk.</p>
          <p>Øvingshistorikken og påbegynte økter er knyttet til kontoen din og slettes sammen med den.</p>
          {deleted ? <p role="status">Kontoen er slettet.</p> : !user ? <a href="#/logg-inn">Logg inn for å administrere kontoen</a> : !dialogOpen ? (
            <Button variant="danger" onClick={() => setConfirming(true)}>Slett konto</Button>
          ) : !hasPassword && !googleConfirmed ? (
            <div aria-label="Bekreft med Google">
              <p>Kontoen logger inn med Google og har ikke passord. Bekreft slettingen med en ny Google-innlogging. Innloggingen må skje de siste fire minuttene før slettingen.</p>
              <div className="account-deletion-actions">
                <Button variant="danger" disabled={busy} onClick={handleGoogleReauthentication}>Bekreft med Google</Button>
                <Button variant="quiet" disabled={busy} onClick={cancelDeletion}>Avbryt</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleDelete} aria-label="Bekreft kontosletting">
              <p>Dette kan ikke angres. Skriv <strong>SLETT</strong> og {hasPassword ? "bekreft passordet ditt" : "bekreft med Google"}. Hvis kontoen eier filer, må eierskapet avklares før kontoen kan slettes.</p>
              <label htmlFor="delete-confirmation">Skriv SLETT</label>
              <input id="delete-confirmation" value={confirmation} onChange={event => setConfirmation(event.target.value)} required autoComplete="off" disabled={busy} />
              {hasPassword && <>
                <label htmlFor="delete-password">Passord</label>
                <input id="delete-password" type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required disabled={busy} />
              </>}
              <div className="account-deletion-actions">
                <Button variant="danger" type="submit" disabled={busy || confirmation !== "SLETT" || (hasPassword && !password)}>{busy ? "Sletter konto…" : "Slett kontoen permanent"}</Button>
                <Button variant="quiet" disabled={busy} onClick={cancelDeletion}>Avbryt</Button>
              </div>
            </form>
          )}
          {error && <p role="alert">{error}</p>}
        </section>}
      </div>
    </main>
  );
};
