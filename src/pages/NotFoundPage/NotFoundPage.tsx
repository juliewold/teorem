import { Link } from "react-router-dom";

/** Shown for every address that matches no route. The static 404.html covers addresses outside the hash routes. */
export const NotFoundPage = () => (
  <main className="page-container">
    <h1>Siden finnes ikke</h1>
    <p className="page-description">Adressen kan være skrevet feil, eller siden kan være flyttet.</p>
    <p><Link to="/">Til forsiden</Link> · <Link to="/fag">Utforsk fag</Link></p>
  </main>
);
