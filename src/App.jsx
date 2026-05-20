import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Services from './sections/Services'
import About from './sections/About'
import Features from './sections/Features'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('nova-ai-theme') ?? 'dark')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    localStorage.setItem('nova-ai-theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1400)

    return () => window.clearTimeout(timer)
  }, [])

  const appShellClass = useMemo(
    () => 'relative min-h-screen overflow-hidden bg-[var(--page-bg)] text-[var(--page-text)] transition-colors duration-500',
    [],
  )

  return (
    <div className={appShellClass}>
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_32%),radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.14),transparent_24%),radial-gradient(circle_at_80%_10%,rgba(34,211,238,0.12),transparent_20%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      </div>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-5"
            >
              <div className="h-16 w-16 rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />
              <div className="text-center">
                <p className="font-display text-2xl font-bold tracking-[0.25em] text-white">NOVA AI</p>
                <p className="mt-2 text-xs uppercase tracking-[0.35em] text-slate-400">Loading experience</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))} />
      <main>
        <Hero />
        <Services />
        <About />
        <Features />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
