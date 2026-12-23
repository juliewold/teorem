import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content site-container">
        <h3>Teorem</h3>

        <p>
          Notater, forelesninger, flashcards og eksamensressurser samlet på ett
          sted.
        </p>

        <p className="footer-copy">
          © 2026 Julie Wold · <a href="#/personvern">Personvernerklæring</a> · <a href="#/vilkar">Vilkår</a>
        </p>
      </div>
    </footer>
  );
};
