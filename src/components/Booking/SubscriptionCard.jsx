import React, { useState } from 'react';
import { CalendarCheck, RefreshCw, Check } from 'lucide-react';
import './SubscriptionCard.css';

const SubscriptionCard = () => {
  const [selected, setSelected] = useState(null);
  const [autoRenew, setAutoRenew] = useState(true);
  const [purchased, setPurchased] = useState(false);

  const plans = [
    { id: 'weekly', label: 'Weekly Pass', price: 299, rides: '5 days', savings: '₹50 saved' },
    { id: 'monthly', label: 'Monthly Pass', price: 999, rides: '22 days', savings: '₹250 saved', popular: true },
  ];

  const handlePurchase = () => {
    if (selected) setPurchased(true);
  };

  if (purchased) {
    return (
      <div className="subscription-card purchased">
        <div className="purchased-icon">
          <Check size={32} />
        </div>
        <h3>Pass Activated!</h3>
        <p>Your {selected === 'weekly' ? 'Weekly' : 'Monthly'} pass is now active. Enjoy hassle-free commutes.</p>
        <div className="pass-badge">
          <CalendarCheck size={16} />
          <span>{selected === 'weekly' ? '5' : '22'} rides remaining</span>
        </div>
      </div>
    );
  }

  return (
    <div className="subscription-card">
      <div className="subscription-header">
        <CalendarCheck size={20} />
        <h3>Recurring Passes</h3>
      </div>
      <p className="subscription-desc">Subscribe for daily commutes. Cancel anytime.</p>

      <div className="plan-grid">
        {plans.map(plan => (
          <button
            key={plan.id}
            className={`plan-option ${selected === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
            onClick={() => setSelected(plan.id)}
          >
            {plan.popular && <span className="popular-badge">Best Value</span>}
            <span className="plan-price">₹{plan.price}</span>
            <span className="plan-label">{plan.label}</span>
            <span className="plan-rides">{plan.rides}</span>
            <span className="plan-savings">{plan.savings}</span>
          </button>
        ))}
      </div>

      <div className="auto-renew">
        <label className="toggle-label">
          <span>Auto-renew</span>
          <button
            className={`toggle-switch ${autoRenew ? 'on' : ''}`}
            onClick={() => setAutoRenew(!autoRenew)}
          >
            <span className="toggle-knob" />
          </button>
        </label>
      </div>

      <button
        className="btn btn-primary subscribe-btn"
        disabled={!selected}
        onClick={handlePurchase}
      >
        {selected ? `Get ${selected === 'weekly' ? 'Weekly' : 'Monthly'} Pass` : 'Select a Plan'}
      </button>
    </div>
  );
};

export default SubscriptionCard;
