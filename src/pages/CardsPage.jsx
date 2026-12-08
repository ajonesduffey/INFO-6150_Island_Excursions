import { useRef, useState } from 'react';
import Card from '../components/Card';
import Modal from '../components/Modal';
import excursions from '../data/excursions';
import './Pages.css';

function CardsPage() {
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);

  function openModal(excursion, e) {
    triggerRef.current = e.currentTarget;
    setSelected(excursion);
  }

  function closeModal() {
    setSelected(null);
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  }

  return (
    <>
      <section className="page">
        <h1 className="page__title">Adventure Island Excursions</h1>
        <p className="page__intro">
          Three ways to explore the island. Choose one to see the details.
        </p>
        <div className="cards-grid">
          {excursions.map((excursion) => (
            <Card
              key={excursion.id}
              img={excursion.img}
              alt={excursion.alt}
              title={excursion.name}
              tagline={excursion.tagline}
              actionText="View details"
              actionLabel={`View details for ${excursion.name}`}
              onAction={(e) => openModal(excursion, e)}
            />
          ))}
        </div>
      </section>

      <Modal
        isOpen={selected !== null}
        onClose={closeModal}
        title={selected ? selected.name : ''}
      >
        {selected && (
          <>
            <p className="excursion-details__description">
              {selected.description}
            </p>
            <dl className="excursion-details">
              <div className="excursion-details__row">
                <dt className="excursion-details__term">Capacity</dt>
                <dd className="excursion-details__value">
                  {selected.capacity}
                </dd>
              </div>
              <div className="excursion-details__row">
                <dt className="excursion-details__term">Duration</dt>
                <dd className="excursion-details__value">
                  {selected.duration}
                </dd>
              </div>
              <div className="excursion-details__row">
                <dt className="excursion-details__term">Cost</dt>
                <dd className="excursion-details__value">{selected.cost}</dd>
              </div>
            </dl>
          </>
        )}
      </Modal>
    </>
  );
}

export default CardsPage;
