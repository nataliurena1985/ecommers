import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p className="footer-brand">Heladería Tucán</p>
      <p>Helados artesanales · Lugano, Capital Federal</p>
      <p>
        © {year} Heladería Tucán — Sinónimo del mejor helado de la zona.
      </p>
    </footer>
  );
};

export default Footer;
