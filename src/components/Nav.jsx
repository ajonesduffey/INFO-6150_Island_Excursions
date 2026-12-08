const PAGES = [
  { id: 'cards', label: 'Excursions' },
  { id: 'about', label: 'About' },
];

function Nav({ page, goToPage }) {
  return (
    <nav className="nav" aria-label="Main">
      <ul className="nav__list">
        {PAGES.map(({ id, label }) => (
          <li className="nav__item" key={id}>
            <button
              type="button"
              className="nav__link"
              aria-current={page === id ? 'page' : undefined}
              onClick={() => goToPage(id)}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
