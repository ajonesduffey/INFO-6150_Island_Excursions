import Button from './Button';
import './Card.css';

function Card({ img, alt, title, tagline, actionText, actionLabel, onAction }) {
  return (
    <article className="card">
      <img className="card__img" src={img} alt={alt} loading="lazy" />
      <div className="card__body">
        <h3 className="card__title">{title}</h3>
        <p className="card__tagline">{tagline}</p>
        <Button
          className="card__action"
          onClick={onAction}
          aria-label={actionLabel}
        >
          {actionText}
        </Button>
      </div>
    </article>
  );
}

export default Card;
