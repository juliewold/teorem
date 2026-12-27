import { useState } from "react";
import { Lock } from "lucide-react";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { buttonClass } from "../../ui/Button/buttonClass";
import { CheckoutError, formatPrice, startCheckout, type SubjectOffer } from "../../../services/content/contentAccess";
import "./OfferPanel.css";

type Props = {
  offer: SubjectOffer;
  // What the offer includes, already in lecture order. The caller names the lectures.
  includes: string[];
  signedIn: boolean;
  // Where the user returns after Checkout, as an app path such as "/#/fag/tdt4109".
  returnPath: string;
  // Heading level for the offer title, so it fits under the page heading.
  headingLevel?: 2 | 3;
};

// The purchase area for one offer. It states the price, what is included and what the purchase gives, and starts Checkout.
// Free offers are never bought: a signed-in user already has them, and a visitor is asked to sign in.
export function OfferPanel({ offer, includes, signedIn, returnPath, headingLevel = 2 }: Props) {
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string>();
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const free = offer.price_ore === 0;

  async function buy() {
    setStarting(true);
    setError(undefined);
    try {
      await startCheckout(offer.id, returnPath);
    } catch (caught) {
      setError(caught instanceof CheckoutError ? caught.message : "Noe gikk galt. Prøv igjen.");
      setStarting(false);
    }
  }

  return <section className="offer-panel" aria-labelledby={`offer-${offer.id}`}>
    <div className="offer-panel-head">
      <div className="offer-panel-copy">
        <p className="offer-panel-kicker">{free ? "Gratis" : "Tilbud"}</p>
        <Heading id={`offer-${offer.id}`} className="offer-panel-title">{offer.title}</Heading>
        {offer.description && <p className="offer-panel-description">{offer.description}</p>}
      </div>
      <p className="offer-panel-price">
        <span className="offer-panel-amount">{formatPrice(offer.price_ore)}</span>
        {!free && <span className="offer-panel-note-small">Engangskjøp</span>}
      </p>
    </div>

    {includes.length > 0 && <div className="offer-panel-includes">
      <h3 className="offer-panel-includes-title">Dette er inkludert</h3>
      <ul>
        {includes.map(label => <li key={label}>{label}</li>)}
      </ul>
    </div>}

    <div className="offer-panel-action">
      {free || !signedIn ? (
        <a className={buttonClass("primary", "medium")} href="#/logg-inn">
          <Lock size={16} aria-hidden="true" /> {free ? "Logg inn for å lese gratis" : "Logg inn for å kjøpe"}
        </a>
      ) : (
        <Button variant="primary" onClick={() => void buy()} disabled={starting}>
          {starting ? "Sender deg til betaling…" : `Kjøp tilgang · ${formatPrice(offer.price_ore)}`}
        </Button>
      )}
      {!free && <p className="offer-panel-note">Tilgangen gis når betalingen er registrert, og vises under Min side.</p>}
    </div>
    {error && <Alert>{error}</Alert>}
  </section>;
}
