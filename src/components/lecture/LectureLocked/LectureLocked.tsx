import "./LectureLocked.css";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { Alert } from "../../ui/Alert/Alert";
import { Button } from "../../ui/Button/Button";
import { buttonClass } from "../../ui/Button/buttonClass";
import { formatPrice, listBuyableOffers, startCheckout, type ContentOffer } from "../../../services/content/contentAccess";

type Props = {
  lecture: { heading: string; title: string };
  subjectId: string;
  featureId: string;
  itemId: string;
  subjectHref: string;
  // Where the user comes back after Checkout, as an app path such as "/#/fag/tdt4109/forelesninger/f2".
  returnPath: string;
};

// Shown in place of a lecture the user may not read yet. It offers the paid offers that include this lecture.
// The lecture's content is never loaded here.
export function LectureLocked({ lecture, subjectId, featureId, itemId, subjectHref, returnPath }: Props) {
  const { user } = useContext(AuthContext);
  const [offers, setOffers] = useState<ContentOffer[]>();
  const [failed, setFailed] = useState(false);
  const [checkout, setCheckout] = useState<{ offerId: string; message: string }>();
  const [starting, setStarting] = useState<string>();

  useEffect(() => {
    let active = true;
    listBuyableOffers(subjectId, featureId, itemId)
      .then(found => { if (active) setOffers(found); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [subjectId, featureId, itemId]);

  async function buy(offer: ContentOffer) {
    setStarting(offer.id);
    setCheckout(undefined);
    try {
      await startCheckout(offer.id, returnPath);
    } catch (error) {
      setCheckout({ offerId: offer.id, message: error instanceof Error ? error.message : "Noe gikk galt. Prøv igjen." });
      setStarting(undefined);
    }
  }

  return <section className="page-container lecture-locked" aria-labelledby="lecture-locked-title">
    <p className="lecture-locked-kicker">{lecture.heading} · Låst</p>
    <h1 id="lecture-locked-title">{lecture.title}</h1>
    <p>Denne forelesningen er del av et betalt tilbud. Når betalingen er registrert, får du tilgang til innholdet. Tilgangen står under Min side.</p>

    {failed && <Alert>Tilbudene kunne ikke hentes. Prøv igjen senere.</Alert>}
    {!failed && !offers && <p role="status">Henter tilbud…</p>}
    {offers?.length === 0 && <p>Det finnes ikke et tilgjengelig tilbud for denne forelesningen ennå.</p>}

    {offers?.map(offer => <article className="ui-card lecture-locked-offer" key={offer.id}>
      <h2>{offer.title}</h2>
      {offer.description && <p>{offer.description}</p>}
      {user
        ? <Button onClick={() => void buy(offer)} disabled={starting !== undefined}>
          Kjøp tilgang · {formatPrice(offer.price_ore)}
        </Button>
        : <a className={buttonClass()} href="#/logg-inn">Logg inn for å kjøpe</a>}
      {checkout?.offerId === offer.id && <Alert>{checkout.message}</Alert>}
    </article>)}

    <p><a href={subjectHref}>← Tilbake til faget</a></p>
  </section>;
}
