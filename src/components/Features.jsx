import { ArrowUpRight, BarChart3, Bot, Check, MessageSquare, PanelsTopLeft, Zap } from 'lucide-react'

const features = [
  { icon: PanelsTopLeft, number: '01', title: 'Projects that make sense', text: 'Every goal, owner, and next step in one clear view. Spend less time searching and more time making progress.', className: 'feature-projects', visual: <div className="mini-board"><div><i className="board-dot purple" /> Planning <b>03</b></div><div><i className="board-dot blue" /> In progress <b>05</b></div><div><i className="board-dot green" /> Done <b>12</b></div></div> },
  { icon: MessageSquare, number: '02', title: 'Good work, together', text: 'Bring the conversation to the work. Share context, give feedback, and make decisions without another meeting.', className: 'feature-team', visual: <div className="comment-visual"><div className="comment-bubble"><span className="avatar avatar-small lilac">JK</span><span>This direction feels right.<small>just now</small></span><span className="comment-heart">♥</span></div><div className="comment-reaction">🙌 <b>3</b></div></div> },
  { icon: Zap, number: '03', title: 'Let the busywork go', text: 'Automate the little things that slow everyone down, so your team can stay in its creative flow.', className: 'feature-automation', visual: <div className="automation-visual"><span>When a task is completed</span><i><Zap size={14} /></i><span>Notify project owner <b>✓</b></span></div> },
  { icon: BarChart3, number: '04', title: 'A clear view of what’s next', text: 'Spot momentum, find the bottlenecks, and make better calls with real-time insights that everyone can understand.', className: 'feature-analytics', visual: <div className="mini-bars">{[34, 50, 42, 69, 54, 80, 66, 94, 72, 100, 84, 108].map((height, index) => <i key={index} style={{ height }} />)}</div> },
]

export default function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <div className="section-heading centered"><span className="section-kicker">A LITTLE MORE FLOW</span><h2>Everything in its right place.<br /><span>Everyone in their element.</span></h2><p>Less tool-hopping. Fewer “quick question” messages.<br className="desktop-break" /> Just a better way to move work forward.</p></div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, number, title, text, className, visual }) => (
            <article className={`feature-card ${className}`} key={number}>
              <div className="feature-top"><span className="feature-icon"><Icon size={18} /></span><span>{number}</span></div>
              <h3>{title}</h3><p>{text}</p>
              <div className="feature-visual">{visual}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
