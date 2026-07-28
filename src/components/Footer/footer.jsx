import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <p>&copy; {year} Dushyanth Gowda. Built with React.</p>
    </footer>
  );
}

export default Footer;