import "./LectureLocked.css";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { OfferPurchase } from "../../content/OfferPurchase/OfferPurchase";
import type { SubjectOffer } from "../../../services/content/contentAccess";
import { useSubjectOffers } from "../../../hooks/useContentAccess";
import { LectureOverviewHeader } from "../LectureOverview/LectureOverview";

type Props = {
  lecture: { heading: string; title: string };
  subjectId: string;
  featureId: string;
  itemId: string;
  // Where the user returns after Checkout, as an app path such as "/#/fag/tdt4109/forelesninger/f2".
  returnPath: string;
};

// Shown in place of a lecture the user may not read yet. The sidebar and navigation stay in the lecture layout around it.
// It offers the unbought offers that include this lecture, in the same compact form as on the subject page.
// The lecture's content is never loaded here.
export function LectureLocked({ lecture, subjectId, featureId, itemId, returnPath }: Props) {
  const { user } = useContext(AuthContext);
  const offers = useSubjectOffers(subjectId);

  const matching = (offers ?? []).filter(offer => !offer.owned && offer.items.some(item =>
    (item.feature_id === null || item.feature_id === featureId) && (item.item_id === null || item.item_id === itemId)));
  // Paid offers come first, so the purchase is the main action on the page. A free sample comes after.
  const ordered: SubjectOffer[] = [...matching].sort((a, b) => Number(a.price_ore === 0) - Number(b.price_ore === 0));

  return <article className="lecture-locked">
    <LectureOverviewHeader kicker={`${lecture.heading} · Låst`} title={lecture.title} />
    {ordered.length > 0 && <p className="lecture-locked-lead">
      Denne forelesningen er låst. Når du har kjøpt tilgang, kan du lese alle forelesningene som tilbudet inkluderer.
    </p>}
    {offers === undefined && <p role="status" className="lecture-locked-lead">Henter tilbud…</p>}
    {offers !== undefined && ordered.length === 0 && <p className="lecture-locked-lead">
      Det finnes ikke et tilgjengelig tilbud for denne forelesningen ennå.
    </p>}
    {ordered.map(offer => <OfferPurchase key={offer.id} offer={offer} signedIn={Boolean(user)} returnPath={returnPath} />)}
  </article>;
}
