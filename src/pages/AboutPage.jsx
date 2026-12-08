import './Pages.css';

const GOOD_TO_KNOW = [
  {
    title: 'Book ahead',
    text: 'Groups are small and fill up fast. Reserve at least 48 hours ahead during peak season.',
  },
  {
    title: 'What to bring',
    text: 'Sunscreen, a refillable water bottle, and closed-toe shoes. Bring a swimsuit for the boat tour.',
  },
  {
    title: 'Safety first',
    text: 'Every excursion includes a briefing, and your guide provides helmets, harnesses, and life jackets.',
  },
];

function AboutPage() {
  return (
    <section className="page">
      <h1 className="page__title">About Adventure Island</h1>
      <div className="about">
        <div className="about__story">
          <p className="page__intro">
            Adventure Island is a small, sun-soaked island with lagoons, jungle
            ridges, and a rainforest canopy, all within a short drive of
            each other.
          </p>
          <p>
            Our local guides run three excursions every day, each built for
            small groups so you get more adventure and fewer crowds.
          </p>
        </div>
        <div className="about__features">
          <h2 className="about__heading">Good to know</h2>
          <ul className="about__list">
            {GOOD_TO_KNOW.map((item) => (
              <li className="about__item" key={item.title}>
                <h3 className="about__item-title">{item.title}</h3>
                <p className="about__item-text">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
