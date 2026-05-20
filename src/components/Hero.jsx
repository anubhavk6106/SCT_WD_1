import { motion } from 'framer-motion'
import { FaArrowRight, FaBrain, FaCircleNodes, FaRobot, FaWandMagicSparkles } from 'react-icons/fa6'

const floatCards = [
  {
    icon: FaBrain,
    title: 'AI Strategy',
    text: 'Build smarter funnels and workflows.',
    className: 'top-4 left-4 sm:top-6 sm:left-6',
  },
  {
    icon: FaRobot,
    title: 'Conversational UX',
    text: 'Turn visitors into qualified leads.',
    className: 'bottom-8 left-0 sm:bottom-12 sm:left-8',
  },
  {
    icon: FaCircleNodes,
    title: 'Connected Systems',
    text: 'Automate your stack end to end.',
    className: 'right-0 top-20 sm:right-2 sm:top-24',
  },
]

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pt-36 sm:px-6 lg:px-8 lg:pt-40"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-8rem] h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-[-4rem] h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_45%),linear-gradient(180deg,rgba(2,6,23,0.1),transparent)]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100/90">
            <FaWandMagicSparkles /> Premium AI Web Agency
          </span>

          <h1 className="font-display mt-6 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Build Intelligent Digital Experiences
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg dark:text-slate-300">
            Nova AI Agency designs high-converting websites, AI automation systems, and polished brand
            experiences for modern startups, agencies, and founders who need a premium digital presence.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              Start Your Project
              <FaArrowRight />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-white/10 dark:border-slate-300/50 dark:bg-white/80 dark:text-slate-900"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-sm text-slate-400 dark:text-slate-500">
            {['Framer Motion UX', 'Responsive by default', 'AI-first positioning'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur dark:border-slate-300/50 dark:bg-white/80"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.18),transparent_28%)]" />
            <div className="relative rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6 shadow-2xl shadow-black/20 backdrop-blur-sm dark:bg-white/70">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Live AI Workspace</p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-white dark:text-slate-950">
                    Conversion Engine
                  </h3>
                </div>
                <div className="rounded-2xl bg-cyan-400/15 p-3 text-cyan-300">
                  <FaCircleNodes />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Traffic Growth', value: '+242%' },
                  { label: 'Lead Quality', value: '95%' },
                  { label: 'Automation Time Saved', value: '32h/wk' },
                  { label: 'Response Speed', value: '< 1s' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 dark:border-slate-200/60 dark:bg-slate-950/5">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{stat.label}</p>
                    <p className="font-display mt-3 text-2xl font-bold text-white dark:text-slate-950">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                <div className="flex items-center gap-3 text-cyan-200">
                  <FaBrain />
                  <p className="text-sm font-semibold uppercase tracking-[0.25em]">AI recommendation</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300 dark:text-slate-700">
                  Launch a premium site with lead capture, intelligent automations, and a visual language that feels
                  built for the next generation of buyers.
                </p>
              </div>
            </div>

            {floatCards.map((card, index) => {
              const Icon = card.icon

              return (
                <motion.div
                  key={card.title}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
                  className={`absolute hidden w-48 rounded-3xl border border-white/10 bg-slate-950/75 p-4 shadow-2xl shadow-black/30 backdrop-blur md:block ${card.className}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-600 p-3 text-white shadow-lg shadow-cyan-500/25">
                      <Icon />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{card.title}</h4>
                      <p className="mt-1 text-xs leading-5 text-slate-300">{card.text}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero