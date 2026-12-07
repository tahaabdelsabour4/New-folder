import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  ['Product', '#product'],
  ['Features', '#features'],
  ['Pricing', '#pricing'],
  ['Resources', '#resources'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav-wrap">
      <nav className="container nav" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="NOVA home">
          <span className="brand-mark"><span /></span>
          <span>NOVA</span>
        </a>
        <div className="nav-links">
          {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
        <div className="nav-actions">
          <a className="sign-in" href="#pricing">Sign in</a>
          <a className="button button-small button-primary" href="#pricing">Get started <ArrowUpRight size={15} /></a>
        </div>
        <button className="mobile-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {open && (
        <div className="mobile-menu">
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href="#pricing" onClick={() => setOpen(false)}>Sign in</a>
          <a className="button button-primary" href="#pricing" onClick={() => setOpen(false)}>Get started <ArrowUpRight size={15} /></a>
        </div>
      )}
    </header>
  )
}
