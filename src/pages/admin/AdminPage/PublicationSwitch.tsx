type PublicationSwitchProps = {
  label: string;
  published: boolean;
  saving: boolean;
  error?: string;
  onChange: () => void;
};

export function PublicationSwitch({ label, published, saving, error, onChange }: PublicationSwitchProps) {
  return <>
    <button className="admin-publication-switch" type="button" role="switch"
      aria-label={`Publiser ${label}`} aria-checked={published} aria-disabled={saving}
      onClick={() => { if (!saving) onChange(); }}>
      <span className="admin-publication-track" aria-hidden="true" />
      <span>{published ? "Publisert" : "Under utvikling"}</span>
    </button>
    <p className="admin-subject-feedback" role={error ? "alert" : "status"}>{error ?? (saving ? "Lagrer …" : "")}</p>
  </>;
}
