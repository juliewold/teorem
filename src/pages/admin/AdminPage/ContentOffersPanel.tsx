import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/Button/Button";
import { Alert } from "../../../components/ui/Alert/Alert";
import { Field } from "../../../components/ui/Field/Field";
import { getSubjectFeatures } from "../../../subjects/features";
import {
  adminGrantOfferAccess,
  adminListOfferGrants,
  adminRevokeOfferAccess,
  addOfferItem,
  createOffer,
  formatPrice,
  listOffersWithItems,
  removeOfferItem,
  updateOffer,
  type AdminGrant,
  type OfferWithItems,
} from "../../../services/content/contentAccess";
import "./ContentOffersPanel.css";

// Admin panel for the content offers that cover this subject. The same tables serve whole subjects, single features,
// single lectures and future packages, so the panel lists offers by the content they contain, not by subject.

type Notice = { tone: "danger" | "success"; text: string };

export function ContentOffersPanel({ subjectId }: { subjectId: string }) {
  const [offers, setOffers] = useState<OfferWithItems[] | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;
    void listOffersWithItems().then(rows => {
      if (active) setOffers(rows);
    }).catch(() => {
      if (active) setNotice({ tone: "danger", text: "Tilbudene kunne ikke hentes. Prøv igjen." });
    });
    return () => { active = false; };
  }, [reload]);

  function refresh(message?: Notice) {
    setNotice(message ?? null);
    setReload(value => value + 1);
  }

  async function run(action: () => Promise<void>, success: string) {
    try {
      await action();
      refresh({ tone: "success", text: success });
    } catch (error) {
      refresh({ tone: "danger", text: error instanceof Error ? error.message : "Noe gikk galt. Prøv igjen." });
    }
  }

  // Offers that contain at least one item from this subject, plus offers without items so a new offer can be filled.
  const relevant = (offers ?? []).filter(offer => offer.content_offer_items.length === 0
    || offer.content_offer_items.some(item => item.subject_id === subjectId));

  return <section className="content-offers" aria-labelledby="tilbud-heading">
    <h2 id="tilbud-heading">Tilbud og tilgang</h2>
    <p className="content-offers-intro">
      Tilbud styrer hvilket innhold som er låst. Et tilbud gir bare tilgang til publisert innhold. Innhold som ikke er publisert, forblir skjult selv om noen har kjøpt det.
    </p>
    {notice && <Alert tone={notice.tone}>{notice.text}</Alert>}
    {offers === null && !notice && <p>Laster tilbud …</p>}
    {relevant.map(offer => <OfferCard key={offer.id} offer={offer} subjectId={subjectId}
      onAction={run} />)}
    <NewOffer onCreated={() => refresh({ tone: "success", text: "Tilbudet er opprettet." })} onError={message => refresh({ tone: "danger", text: message })} />
  </section>;
}

function OfferCard({ offer, subjectId, onAction }: {
  offer: OfferWithItems;
  subjectId: string;
  onAction: (action: () => Promise<void>, success: string) => Promise<void>;
}) {
  const [grants, setGrants] = useState<AdminGrant[] | null>(null);
  const [itemFeature, setItemFeature] = useState<string>(getSubjectFeatures(subjectId)[0]?.id ?? "");
  const [itemKey, setItemKey] = useState("");
  const [username, setUsername] = useState("");
  const [note, setNote] = useState("");
  const [grantsReload, setGrantsReload] = useState(0);

  useEffect(() => {
    let active = true;
    void adminListOfferGrants(offer.id).then(rows => {
      if (active) setGrants(rows);
    }).catch(() => {
      if (active) setGrants([]);
    });
    return () => { active = false; };
  }, [offer.id, grantsReload]);

  const items = offer.content_offer_items.filter(item => item.subject_id === subjectId);

  return <article className="ui-card content-offer-card">
    <header>
      <h3>{offer.title}</h3>
      <p className="content-offer-meta">{offer.id} · {formatPrice(offer.price_ore)} · {offer.is_published ? "Publisert" : "Skjult"}</p>
    </header>

    <Button variant="quiet" size="small" onClick={() => void onAction(
      () => updateOffer(offer.id, { is_published: !offer.is_published }),
      offer.is_published ? "Tilbudet er skjult." : "Tilbudet er publisert.")}>
      {offer.is_published ? "Skjul tilbud" : "Publiser tilbud"}
    </Button>

    <h4>Innhold i tilbudet</h4>
    {items.length === 0 && <p>Ingen innhold i dette faget.</p>}
    <ul className="content-offer-items">
      {items.map(item => <li key={item.id}>
        <span>{item.feature_id ?? "Hele faget"}{item.item_id ? ` · ${item.item_id}` : ""}</span>
        <Button variant="quiet" size="small" onClick={() => void onAction(() => removeOfferItem(item.id), "Innholdet er fjernet fra tilbudet.")}>Fjern</Button>
      </li>)}
    </ul>
    <form className="content-offer-form" onSubmit={event => {
      event.preventDefault();
      const key = itemKey.trim();
      void onAction(async () => {
        await addOfferItem({ offer_id: offer.id, subject_id: subjectId, feature_id: itemFeature, item_id: key || null });
        setItemKey("");
      }, "Innholdet er lagt til i tilbudet.");
    }}>
      <Field label="Funksjon">
        <select value={itemFeature} onChange={event => setItemFeature(event.target.value)}>
          {getSubjectFeatures(subjectId).map(feature => <option key={feature.id} value={feature.id}>{feature.title}</option>)}
        </select>
      </Field>
      <Field label="Nøkkel for forelesning" hint="For eksempel f3. La stå tomt for hele funksjonen.">
        <input value={itemKey} onChange={event => setItemKey(event.target.value)} placeholder="f3" />
      </Field>
      <Button type="submit" variant="quiet" size="small">Legg til innhold</Button>
    </form>

    <h4>Manuell tilgang</h4>
    <form className="content-offer-form" onSubmit={event => {
      event.preventDefault();
      void onAction(async () => {
        await adminGrantOfferAccess(username.trim(), offer.id, note.trim());
        setUsername("");
        setNote("");
        setGrantsReload(value => value + 1);
      }, "Tilgangen er gitt.");
    }}>
      <Field label="Brukernavn">
        <input value={username} onChange={event => setUsername(event.target.value)} required />
      </Field>
      <Field label="Notat" hint="Hvorfor tilgangen gis, for eksempel pilot eller avtale.">
        <input value={note} onChange={event => setNote(event.target.value)} />
      </Field>
      <Button type="submit" variant="quiet" size="small">Gi tilgang</Button>
    </form>
    {grants === null && <p>Laster tilganger …</p>}
    {grants && grants.length === 0 && <p>Ingen har tilgang via dette tilbudet ennå.</p>}
    {grants && grants.length > 0 && <ul className="content-offer-items">
      {grants.map(grant => <li key={grant.id}>
        <span>{grant.username ?? "ukjent bruker"} · {grant.source_type === "manual" ? "manuell" : grant.source_type === "purchase" ? "kjøp" : "pakke"} · {grant.status === "active" ? "aktiv" : "fjernet"}{grant.note ? ` · ${grant.note}` : ""}</span>
        {grant.source_type === "manual" && grant.status === "active" && <Button variant="quiet" size="small"
          onClick={() => void onAction(async () => {
            await adminRevokeOfferAccess(grant.id);
            setGrantsReload(value => value + 1);
          }, "Tilgangen er fjernet.")}>Fjern tilgang</Button>}
      </li>)}
    </ul>}
  </article>;
}

function NewOffer({ onCreated, onError }: { onCreated: () => void; onError: (message: string) => void }) {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [priceKr, setPriceKr] = useState("0");
  const [busy, setBusy] = useState(false);

  return <details className="content-offer-new">
    <summary>Nytt tilbud</summary>
    <form className="content-offer-form" onSubmit={event => {
      event.preventDefault();
      setBusy(true);
      const price = Math.round(Number(priceKr) * 100);
      createOffer({ id: id.trim(), title: title.trim(), price_ore: Number.isFinite(price) ? price : -1, is_published: false })
        .then(() => { setId(""); setTitle(""); onCreated(); })
        .catch(error => onError(error instanceof Error ? error.message : "Tilbudet kunne ikke lagres."))
        .finally(() => setBusy(false));
    }}>
      <Field label="ID" hint="Små bokstaver, tall og bindestrek.">
        <input value={id} onChange={event => setId(event.target.value)} pattern="[a-z0-9-]{3,80}" required />
      </Field>
      <Field label="Tittel">
        <input value={title} onChange={event => setTitle(event.target.value)} required />
      </Field>
      <Field label="Pris i kroner" hint="0 gir gratis tilgang for innloggede brukere.">
        <input value={priceKr} onChange={event => setPriceKr(event.target.value)} inputMode="numeric" required />
      </Field>
      <Button type="submit" variant="quiet" size="small" disabled={busy}>Opprett tilbud</Button>
    </form>
  </details>;
}
