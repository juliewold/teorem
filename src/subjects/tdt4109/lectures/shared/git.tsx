// Figurene til Git. De bruker de samme pilene som figuren over JSON.

/** Hvor en endring er, og kommandoene som flytter den videre. */
export function Gitvei() {
  const rad = (fra: string, hvorFra: string, ut: string, til: string, hvorTil: string, inn?: string) => (
    <div key={ut}>
      <span><b>{fra}</b><small>{hvorFra}</small></span>
      <span className="itgk-jsonpiler">
        <span className="itgk-pil has-navn"><code>{ut}</code></span>
        {inn && <span className="itgk-pil has-navn is-tilbake"><code>{inn}</code></span>}
      </span>
      <span><b>{til}</b><small>{hvorTil}</small></span>
    </div>
  );
  return (
    <figure className="itgk-jsonvei">
      {rad("Filene dine", "endret, men ikke valgt", "git add", "Valgt", "klar til å lagres")}
      {rad("Valgt", "på din maskin", "git commit", "Historikken", "på din maskin")}
      {rad("Historikken", "på din maskin", "git push", "GitHub", "på nettet, for alle i gruppen", "git pull")}
    </figure>
  );
}

/** To grener som skilles og slås sammen igjen. */
export function Grener() {
  const [oppe, nede] = [36, 104];
  const prikk = (x: number, y: number) => <circle key={`${x},${y}`} cx={x} cy={y} r={6} />;
  return (
    <figure className="itgk-kalltre itgk-flyt">
      <svg viewBox="0 0 520 134" style={{ width: 520 }} role="img" aria-label="Grenen rapport skilles fra main etter andre commit, får to egne commits og slås sammen med main igjen.">
        <polyline points={`90,${oppe} 480,${oppe}`} />
        <polyline points={`170,${oppe} 230,${nede} 330,${nede} 410,${oppe}`} />
        {[[90, oppe], [170, oppe], [290, oppe], [410, oppe], [480, oppe], [230, nede], [330, nede]].map(([x, y]) => prikk(x, y))}
        <text x={36} y={oppe}>main</text>
        <text x={170} y={nede}>rapport</text>
        <text x={410} y={oppe - 22} className="is-svar">merge</text>
      </svg>
      <figcaption>Hver prikk er én commit. Arbeidet på rapport påvirker ikke main før de slås sammen.</figcaption>
    </figure>
  );
}
