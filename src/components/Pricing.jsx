import { ArrowRight, Check } from 'lucide-react'

const plans = [
  { name: 'Starter', intro: 'A better way to get started.', price: '$0', suffix: 'forever', features: ['Up to 5 team members', 'Unlimited projects', 'Project boards & lists', 'Basic integrations'], action: 'Start for free' },
  { name: 'Pro', intro: 'For teams ready to find their flow.', price: '$12', suffix: 'per user / month', featured: true, features: ['Everything in Starter, plus', 'Unlimited team members', 'Workflow automations', 'Advanced insights', 'Priority support'], action: 'Try Pro free' },
  { name: 'Enterprise', intro: 'More power for big ideas.', price: 'Let’s talk', suffix: 'tailored to your team', features: ['Everything in Pro, plus', 'Advanced admin controls', 'Dedicated success manager', 'Custom onboarding', 'SAML single sign-on'], action: 'Talk to our team' },
]

export default function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <div className="section-heading centered"><span className="section-kicker">STRAIGHTFORWARD PRICING</span><h2>Good things shouldn’t<br className="desktop-break" /> come with <span>surprises.</span></h2><p>Start free, grow when you’re ready. Every plan comes with the essentials to do your best work.</p></div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`price-card ${plan.featured ? 'price-featured' : ''}`} key={plan.name}>
              {plan.featured && <div className="popular-label">THE TEAM FAVORITE</div>}
              <h3>{plan.name}</h3><p className="plan-intro">{plan.intro}</p>
              <div className="price">{plan.price}<span>{plan.suffix}</span></div>
              <a className={`button ${plan.featured ? 'button-primary' : 'button-outline'} price-button`} href="mailto:hello@nova.example">{plan.action}<ArrowRight size={15} /></a>
              <div className="plan-divider" /><p className="includes">What’s included</p>
              <ul>{plan.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="pricing-note">All plans include a 14-day Pro trial. No credit card needed.</p>
      </div>
    </section>
  )
}
