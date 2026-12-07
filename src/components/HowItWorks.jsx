import { ArrowRight, Check, MousePointer2, Sparkles, UsersRound } from 'lucide-react'

const steps = [
  { icon: MousePointer2, title: 'Bring your work together', text: 'Start with a project, pull in the right people, and give every idea a place to land.' },
  { icon: UsersRound, title: 'Find your team’s rhythm', text: 'Make the plan visible. Share ownership. Keep everyone moving in the same direction.' },
  { icon: Sparkles, title: 'Make room for great work', text: 'Let NOVA take care of the busywork while your team focuses on what matters.' },
]

export default function HowItWorks() {
  return (
    <section className="section process-section">
      <div className="container process-layout">
        <div className="process-intro">
          <span className="section-kicker">SIMPLE BY DESIGN</span>
          <h2>From scattered<br />to <span>in sync.</span></h2>
          <p>Good work shouldn’t need a complicated system. NOVA makes it easy to get started — and even easier to keep going.</p>
          <a className="text-link" href="#pricing">Find your flow <ArrowRight size={15} /></a>
          <div className="process-decoration"><span className="deco-orb orb-a" /><span className="deco-orb orb-b" /><span className="deco-star">✳</span><div className="deco-card"><span className="deco-check"><Check size={13} /></span><span>Project on track<small>Just the way it should be.</small></span></div></div>
        </div>
        <div className="steps">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <article className="step-card" key={title}>
              <span className="step-number">0{index + 1}</span><div className="step-icon"><Icon size={19} /></div>
              <div><h3>{title}</h3><p>{text}</p></div>
              {index < steps.length - 1 && <span className="step-connector" />}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
