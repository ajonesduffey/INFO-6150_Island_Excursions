import Nav from './Nav';
import './Header.css';

function Header({ page, goToPage }) {
  return (
    <header className="header">
      <div className="header__inner">
        <p className="header__brand">
          <span className="header__logo" aria-hidden="true">
            🌴
          </span>
          Adventure Island
        </p>
        <Nav page={page} goToPage={goToPage} />
      </div>
    </header>
  );
}

export default Header;
