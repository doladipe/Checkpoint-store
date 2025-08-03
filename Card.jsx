import React from 'react';
import PropTypes from 'prop-types';
import './Card.css';

/**
 * Reusable Card component for displaying pricing plans or product information
 * @param {Object} props - Component props
 * @param {string} props.title - Card title
 * @param {string} props.price - Price to display
 * @param {string[]} props.features - Array of feature strings
 * @param {string} [props.buttonText='Start Trial'] - Button text
 * @param {boolean} [props.isFeatured=false] - Whether this card is featured
 * @param {Function} [props.onButtonClick] - Button click handler
 * @param {string} [props.className] - Additional CSS classes
 */
const Card = ({
  title,
  price,
  features = [],
  buttonText = 'Start Trial',
  isFeatured = false,
  onButtonClick,
  className = ''
}) => {
  const cardClasses = [
    'card',
    isFeatured ? 'card--featured' : '',
    className
  ].filter(Boolean).join(' ');

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick(title, price);
    }
  };

  return (
    <div className={cardClasses}>
      <div className="card__header">
        <h2 className="card__title">{title}</h2>
        <div className="card__price">
          {price}
          <span className="card__price-period">/month</span>
        </div>
      </div>
      
      <ul className="card__features">
        {features.map((feature, index) => (
          <li key={index} className="card__feature">
            {feature}
          </li>
        ))}
      </ul>
      
      <button 
        className="card__button" 
        onClick={handleButtonClick}
        type="button"
      >
        {buttonText}
      </button>
    </div>
  );
};

Card.propTypes = {
  title: PropTypes.string.isRequired,
  price: PropTypes.string.isRequired,
  features: PropTypes.arrayOf(PropTypes.string),
  buttonText: PropTypes.string,
  isFeatured: PropTypes.bool,
  onButtonClick: PropTypes.func,
  className: PropTypes.string
};

export default Card;