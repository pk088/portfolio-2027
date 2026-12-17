import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { NAV, profile } from '../data/profile'
import useActiveSection from '../hooks/useActiveSection'
import Monogram from './Monogram'

const ids = NAV.map((n) => n.id)

export default function Nav() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6">
      <nav aria-label="Main" className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 pl-3">
        <a href="#home" aria-label="Prajwal Kharat, home" className="flex items-center gap-2.5 pr-2">
          <Monogram />
          <span className="hidden font-display text-sm font-bold sm:block">Prajwal Kharat</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="relative block rounded-full px-4 py-2 text-sm font-medium" aria-current={active === n.id ? 'page' : undefined}>
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span className={`relative transition-colors ${active === n.id ? 'text-paper' : 'text-ink/75 hover:text-ink'}`}>{n.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun px-4 py-2 text-sm font-bold text-ink transition hover:brightness-105">
            <Download size={15} aria-hidden="true" /> <span className="hidden sm:inline">Resume</span><span className="sm:hidden">CV</span>
          </a>
          <button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper lg:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }} className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden">
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block rounded-2xl px-4 py-3 font-display text-lg font-bold ${active === n.id ? 'bg-ink text-paper' : ''}`}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
