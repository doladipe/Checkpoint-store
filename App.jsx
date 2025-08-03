import React from 'react';
import Card from './Card';
import './App.css';

const App = () => {
  const pricingPlans = [
    {
      title: 'Starter',
      price: '$4.99',
      features: [
        '500 MB Storage',
        'Community Support',
        'Basic Features',
        'Email Support'
      ],
      buttonText: 'Get Started',
      isFeatured: false
    },
    {
      title: 'Basic Plan',
      price: '$9.99',
      features: [
        '1 GB Storage',
        'Basic Support',
        'All Core Features',
        'Email Support',
        'Mobile App Access'
      ],
      buttonText: 'Start Trial',
      isFeatured: false
    },
    {
      title: 'Pro Plan',
      price: '$19.99',
      features: [
        '10 GB Storage',
        'Priority Support',
        'All Pro Features',
        'Phone Support',
        'Advanced Analytics',
        'API Access'
      ],
      buttonText: 'Start Trial',
      isFeatured: true
    },
    {
      title: 'Enterprise',
      price: '$49.99',
      features: [
        'Unlimited Storage',
        '24/7 Support',
        'All Features',
        'Dedicated Manager',
        'Custom Integrations',
        'SLA Guarantee',
        'White-label Options'
      ],
      buttonText: 'Contact Sales',
      isFeatured: false
    }
  ];

  const handleCardClick = (title, price) => {
    console.log(`Card clicked: ${title} - ${price}`);
    // Here you could redirect to a payment page, show a modal, etc.
    alert(`You selected: ${title} at ${price}/month`);
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Choose Your Plan</h1>
        <p className="app__subtitle">
          Select the perfect plan for your needs. Start with a free trial and upgrade anytime.
        </p>
      </header>

      <main className="app__main">
        <div className="cards-container">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              title={plan.title}
              price={plan.price}
              features={plan.features}
              buttonText={plan.buttonText}
              isFeatured={plan.isFeatured}
              onButtonClick={handleCardClick}
            />
          ))}
        </div>
      </main>

      <footer className="app__footer">
        <p>All plans include a 14-day free trial. Cancel anytime.</p>
      </footer>
    </div>
  );
};

export default App;