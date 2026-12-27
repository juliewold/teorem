import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import { formatPrice, listMyPurchases, type MyPurchase } from "../../services/content/contentAccess";
import "./PurchaseHistory.css";

const STATUS_LABEL: Record<MyPurchase["status"], string> = {
  pending: "Venter på betaling",
  paid: "Betalt",
  failed: "Mislyktes",
  expired: "Utløpt",
  refunded: "Refundert",
  review: "Under kontroll",
};

// The purchase history of the signed-in user, shown under Konto on the settings page.
export function PurchaseHistory() {
  const { user } = useContext(AuthContext);
  const [purchases, setPurchases] = useState<MyPurchase[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void listMyPurchases().then(rows => {
      if (active) setPurchases(rows);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [user]);

  if (!user) return null;
  return <section className="ui-panel settings-card" aria-labelledby="purchase-history-title">
    <h2 id="purchase-history-title">Kjøp</h2>
    {failed && <p role="alert">Kjøpshistorikken kunne ikke hentes. Prøv igjen senere.</p>}
    {!failed && purchases === null && <p>Laster kjøp …</p>}
    {purchases?.length === 0 && <p>Du har ingen kjøp ennå.</p>}
    {purchases && purchases.length > 0 && <ul className="purchase-history">
      {purchases.map(purchase => {
        const date = new Date(purchase.paid_at ?? purchase.created_at).toLocaleDateString("nb-NO");
        return <li key={purchase.id} className="purchase-history-row">
          <div>
            <h3>{purchase.offer?.title ?? "Tilbud"}</h3>
            <p>{STATUS_LABEL[purchase.status]} · {date}</p>
          </div>
          <strong>{formatPrice(purchase.amount_ore)}</strong>
        </li>;
      })}
    </ul>}
  </section>;
}
