import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__text">
          &copy; {new Date().getFullYear()} Adventure Island Excursions 
        </p>
        <p className="footer__text footer__text--small">
          Adventure Island is fictional. All excursions, prices, and details are
          made up.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
