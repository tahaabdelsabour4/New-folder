import { ArrowUpRight } from 'lucide-react'

const columns = [
  { title: 'Product', links: [['Features', '#features'], ['Pricing', '#pricing'], ['Integrations', '#features'], ['Changelog', '#resources']] },
  { title: 'Company', links: [['About us', '#resources'], ['Careers', '#resources'], ['Our story', '#resources'], ['Contact', 'mailto:hello@nova.example']] },
  { title: 'Resources', links: [['Help center', '#resources'], ['Guides', '#resources'], ['Community', '#resources'], ['Status', '#resources']] },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand" href="#" aria-label="NOVA home"><span className="brand-mark"><span /></span><span>NOVA</span></a><p>A little more focus.<br />A lot more good work.</p><div className="social-links"><a href="https://www.linkedin.com/" aria-label="LinkedIn">in</a><a href="https://x.com/" aria-label="X">𝕏</a><a href="https://www.instagram.com/" aria-label="Instagram">ig</a></div></div>
          {columns.map((column) => <div className="footer-column" key={column.title}><h3>{column.title}</h3>{column.links.map(([label, href]) => <a href={href} key={label}>{label}<ArrowUpRight size={11} /></a>)}</div>)}
          <div className="footer-note"><span className="footer-orbit">✳</span><p>Make space for<br /><b>your best work.</b></p></div>
        </div>
        <div className="footer-bottom"><span>© 2025 NOVA Technologies, Inc.</span><div><a href="#resources">Privacy</a><a href="#resources">Terms</a><a href="#resources">Cookies</a></div><span>Made for teams with big ideas <b>✳</b></span></div>
      </div>
    </footer>
  )
}
