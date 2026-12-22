import { Link } from "react-router-dom";
import { buttonClass } from "../../components/ui/Button/buttonClass";

/** Shown for every address that matches no route. The static 404.html covers addresses outside the hash routes. */
export const NotFoundPage = () => (
  <main className="page-container">
    <h1>Siden finnes ikke</h1>
    <p className="page-description">Adressen kan være skrevet feil, eller siden kan være flyttet.</p>
    <p>
      <Link className={buttonClass("primary")} to="/">Til forsiden</Link>{" "}
      <Link className={buttonClass("quiet")} to="/fag">Utforsk fag</Link>
    </p>
  </main>
);
