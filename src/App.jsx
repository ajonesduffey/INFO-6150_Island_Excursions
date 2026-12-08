import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CardsPage from './pages/CardsPage';
import AboutPage from './pages/AboutPage';

function App() {
  const [page, setPage] = useState('cards');
  const mainRef = useRef(null);
  const previousPageRef = useRef(page);

  useEffect(() => {
    if (previousPageRef.current !== page) {
      previousPageRef.current = page;
      mainRef.current.focus();
    }
  }, [page]);

  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header page={page} goToPage={setPage} />
      <main
        id="main-content"
        className="app__main"
        ref={mainRef}
        tabIndex={-1}
      >
        {page === 'cards' && <CardsPage />}
        {page === 'about' && <AboutPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
