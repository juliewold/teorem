// Forespørselen og svaret når et program henter data fra en tjener. Svaret er det samme som programmene i leksjonen får.

export function Foresporsel({ adresse, svar }: { adresse: string; /** Statuskoden, et mellomrom og innholdet. */ svar: string }) {
  const [status] = svar.split(" ");
  return (
    <figure className="itgk-jsonvei itgk-foresporsel">
      <div>
        <span><b>Programmet ditt</b><small>spør og venter</small></span>
        <span className="itgk-jsonpiler">
          <span className="itgk-pil has-navn"><small>Forespørsel</small><code>GET {adresse}</code></span>
          <span className="itgk-pil has-navn is-tilbake"><small>Svar</small><code>{status}</code> og en tekst</span>
        </span>
        <span><b>Tjeneren</b><small>finner dataene og svarer</small></span>
      </div>
    </figure>
  );
}
