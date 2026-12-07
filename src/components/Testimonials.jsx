import { Star } from 'lucide-react'

const quotes = [
  { quote: 'NOVA gave our team back the thing we were missing most: a sense of calm. We actually know what’s happening, and we have more time to do the work we love.', name: 'Maya Chen', role: 'Co-founder, Northstar', initials: 'MC', tone: 'peach' },
  { quote: 'We went from five different tools and a lot of guesswork to one place that just makes sense. Onboarding the team took an afternoon, not a month.', name: 'Jordan Rivera', role: 'Head of Operations, Vertex', initials: 'JR', tone: 'lilac' },
  { quote: 'It’s the first project tool that our creative team genuinely enjoys using. The visibility is incredible, but it never feels like we’re being micromanaged.', name: 'Sam Patel', role: 'Creative Director, Arc Studio', initials: 'SP', tone: 'mint' },
]

export default function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-heading centered"><span className="section-kicker">GOOD WORK, GOOD WORDS</span><h2>Don’t just take<br className="desktop-break" /> <span>our word for it.</span></h2></div>
        <div className="testimonial-grid">
          {quotes.map((quote) => (
            <article className="testimonial-card" key={quote.name}>
              <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
              <blockquote>“{quote.quote}”</blockquote>
              <div className="testimonial-person"><span className={`avatar testimonial-avatar ${quote.tone}`}>{quote.initials}</span><span><b>{quote.name}</b><small>{quote.role}</small></span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
