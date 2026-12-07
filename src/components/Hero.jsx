import { ArrowRight, Play } from 'lucide-react'
import DashboardPreview from './DashboardPreview.jsx'

export default function Hero() {
  return (
    <section className="hero-section" id="product">
      <div className="hero-glow" />
      <div className="container hero">
        <div className="hero-copy">
          <div className="announcement"><span className="announcement-icon">✳</span> Meet your new favorite workspace <ArrowRight size={13} /></div>
          <h1>Your team’s best<br className="desktop-break" /> work starts <span>here.</span></h1>
          <p>All your projects, people, and priorities — finally moving in the same direction. Meet the calm, connected workspace your team deserves.</p>
          <div className="hero-actions"><a className="button button-primary" href="#pricing">Start for free <ArrowRight size={16} /></a><a className="button button-quiet" href="#features"><span className="play-icon"><Play size={12} fill="currentColor" /></span> See how it works</a></div>
          <div className="hero-trust"><div className="mini-avatars"><span className="avatar peach">AM</span><span className="avatar lilac">JK</span><span className="avatar mint">SL</span><span className="avatar butter">RD</span></div><span><b>2,000+</b> teams do their best work with NOVA</span></div>
        </div>
        <div className="hero-visual"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="hero-dash-label"><span className="live-dot" /> YOUR TEAM, IN SYNC</div><DashboardPreview /></div>
      </div>
    </section>
  )
}
