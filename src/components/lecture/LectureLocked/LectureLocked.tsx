import "./LectureLocked.css";
import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext/AuthContext";
import { OfferPanel } from "../../content/OfferPanel/OfferPanel";
import { offerItemLabels, type SubjectOffer } from "../../../services/content/contentAccess";
import { useSubjectOffers } from "../../../hooks/useContentAccess";
import { LectureOverviewHeader } from "../LectureOverview/LectureOverview";
import type { SidebarLecture } from "../LectureSidebar/LectureSidebar";

type Props = {
  lecture: { heading: string; title: string };
  subjectId: string;
  featureId: string;
  itemId: string;
  // The lectures of the subject, for naming what an offer includes.
  lectures: readonly SidebarLecture[];
  // Where the user returns after Checkout, as an app path such as "/#/fag/tdt4109/forelesninger/f2".
  returnPath: string;
};

// Shown in place of a lecture the user may not read yet. The sidebar and navigation stay in the lecture layout around it.
// It offers the unbought offers that include this lecture. The lecture's content is never loaded here.
export function LectureLocked({ lecture, subjectId, featureId, itemId, lectures, returnPath }: Props) {
  const { user } = useContext(AuthContext);
  const offers = useSubjectOffers(subjectId);
  const title = (key: string) => lectures.find(item => item.key === key)?.title;

  const matching = (offers ?? []).filter(offer => !offer.owned && offer.items.some(item =>
    (item.feature_id === null || item.feature_id === featureId) && (item.item_id === null || item.item_id === itemId)));
  // Paid offers come first, so the purchase is the main action on the page. A free sample comes after.
  const ordered: SubjectOffer[] = [...matching].sort((a, b) => Number(a.price_ore === 0) - Number(b.price_ore === 0));
  const onlyFree = ordered.length > 0 && ordered.every(offer => offer.price_ore === 0);

  return <article className="lecture-locked">
    <LectureOverviewHeader kicker={`${lecture.heading} · Låst`} title={lecture.title} />
    {offers === undefined && <p role="status" className="lecture-locked-lead">Henter tilbud…</p>}
    {offers !== undefined && ordered.length === 0 && <p className="lecture-locked-lead">
      Det finnes ikke et tilgjengelig tilbud for denne forelesningen ennå.
    </p>}
    {ordered.length > 0 && <p className="lecture-locked-lead">
      {onlyFree ? "Denne forelesningen er gratis for innloggede brukere." : "Denne forelesningen er del av et betalt tilbud. Når betalingen er registrert, får du tilgang til innholdet."}
    </p>}
    {ordered.map(offer => <OfferPanel key={offer.id} offer={offer} includes={offerItemLabels(offer, title)}
      signedIn={Boolean(user)} returnPath={returnPath} />)}
  </article>;
}
