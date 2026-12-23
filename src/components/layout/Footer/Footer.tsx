import "./Footer.css";

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content site-container">
        <p>© 2026 Julie Wold · Teorem</p>
        <nav aria-label="Juridisk">
          <a href="#/personvern">Personvernerklæring</a>
          <a href="#/vilkar">Vilkår</a>
        </nav>
      </div>
    </footer>
  );
};
