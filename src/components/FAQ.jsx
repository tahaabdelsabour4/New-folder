import { ChevronDown } from 'lucide-react'

const questions = [
  { question: 'What is NOVA?', answer: 'NOVA is a connected project workspace for planning work, collaborating with your team, and seeing progress — all in one calm, clear place.' },
  { question: 'Can I try NOVA before choosing a plan?', answer: 'Absolutely. Every new workspace gets a 14-day trial of Pro, with no credit card required. You can continue on the free Starter plan or choose a paid plan whenever you’re ready.' },
  { question: 'Can I invite clients or external collaborators?', answer: 'Yes. Invite guests to specific projects so they can see the work that matters to them without getting access to your entire workspace.' },
  { question: 'What happens if my team grows?', answer: 'You can upgrade or change your plan at any time. Your projects and data stay right where they are, so the transition is seamless.' },
  { question: 'Can I cancel at any time?', answer: 'Of course. You can cancel a paid plan at any time from your workspace settings. Your plan stays active through the end of the billing period.' },
]

export default function FAQ() {
  return (
    <section className="section faq-section" id="resources">
      <div className="container faq-layout">
        <div className="faq-intro"><span className="section-kicker">GOOD QUESTIONS</span><h2>Wondering<br />about <span>something?</span></h2><p>Here are a few things teams ask us. Still curious? We’re always happy to chat.</p><a className="text-link" href="mailto:hello@nova.example">Talk to a real human <span>↗</span></a></div>
        <div className="faq-list">
          {questions.map(({ question, answer }, index) => (
            <details className="faq-item" key={question} open={index === 0}>
              <summary>{question}<ChevronDown size={17} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
