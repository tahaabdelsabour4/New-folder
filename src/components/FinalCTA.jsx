import { ArrowRight, Sparkles } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="container final-cta">
      <div className="cta-glow" />
      <span className="cta-sparkle"><Sparkles size={18} /></span>
      <span className="section-kicker">A LITTLE LESS CHAOS. A LOT MORE YES.</span>
      <h2>Your next great idea<br />deserves <span>a great start.</span></h2>
      <p>Get your team together in NOVA. Your first 14 days of Pro are on us.</p>
      <a className="button button-light" href="#pricing">Start your free workspace <ArrowRight size={16} /></a>
      <small>No credit card. No complicated setup. Just get going.</small>
    </section>
  )
}
