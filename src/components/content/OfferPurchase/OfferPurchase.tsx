import { useState } from "react";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { buttonClass } from "../../ui/Button/buttonClass";
import { CheckoutError, formatPrice, offerScopeText, startCheckout, type SubjectOffer } from "../../../services/content/contentAccess";
import "./OfferPurchase.css";

type Props = {
  offer: SubjectOffer;
  signedIn: boolean;
  // Where the user returns after Checkout, as an app path such as "/#/fag/tdt4109".
  returnPath: string;
  // Heading level for the offer title, so it fits under the page heading.
  headingLevel?: 2 | 3;
};

// A compact purchase row for one offer: title, price, what it includes and the buy button. The lecture list is not
// repeated here; the row only says which lectures the offer covers. Free offers are never bought: a visitor signs in.
export function OfferPurchase({ offer, signedIn, returnPath, headingLevel = 2 }: Props) {
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string>();
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const free = offer.price_ore === 0;
  const scope = offerScopeText(offer.items);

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

  return <section className="offer-purchase" aria-labelledby={`offer-${offer.id}`}>
    <div className="offer-purchase-info">
      <Heading id={`offer-${offer.id}`} className="offer-purchase-title">{offer.title}</Heading>
      <p className="offer-purchase-price">
        <strong>{formatPrice(offer.price_ore)}</strong>
        {!free && <span>Engangskjøp</span>}
      </p>
      {scope && <p className="offer-purchase-scope">{scope}</p>}
    </div>
    <div className="offer-purchase-action">
      {free || !signedIn ? (
        <a className={buttonClass("primary", "medium")} href="#/logg-inn">
          {free ? "Logg inn for å lese gratis" : "Logg inn for å kjøpe"}
        </a>
      ) : (
        <Button variant="primary" onClick={() => void buy()} disabled={starting}>
          {starting ? "Sender deg til betaling…" : "Lås opp kurset"}
        </Button>
      )}
    </div>
    {error && <div className="offer-purchase-error"><Alert>{error}</Alert></div>}
  </section>;
}
