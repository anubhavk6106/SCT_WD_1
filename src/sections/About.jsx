import { motion } from 'framer-motion'
import { FaChartLine, FaRocket, FaShieldHalved, FaWandMagicSparkles } from 'react-icons/fa6'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'

const stats = [
  { label: 'Projects Delivered', value: '120+' },
  { label: 'Average Growth Lift', value: '3.4x' },
  { label: 'Client Satisfaction', value: '98%' },
  { label: 'Launch Speed', value: '2 weeks' },
]

const highlights = [
  { icon: FaRocket, title: 'Launch Faster', text: 'Move from idea to polished live experience without design debt.' },
  { icon: FaChartLine, title: 'Grow Smarter', text: 'Position the website to convert more qualified visitors into leads.' },
  { icon: FaShieldHalved, title: 'Build Securely', text: 'Use robust patterns, safer forms, and production-ready implementation.' },
]

function About() {
  return (
    <section id="about" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="A creative partner for AI-first brands"
          description="Nova AI Agency helps startups and service businesses present a sharper digital story with premium visuals, stronger messaging, and practical automation."
          align="left"
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.16),transparent_30%)]" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100">
                  <FaWandMagicSparkles /> What we do
                </span>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 dark:text-slate-700">
                  We blend modern web design, AI product thinking, and conversion strategy into one cohesive
                  experience. The result is a homepage that feels expensive, credible, and easy to trust.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {highlights.map((item) => {
                    const Icon = item.icon

                    return (
                      <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5 dark:border-slate-200/60 dark:bg-white/70">
                        <div className="flex items-center gap-3 text-cyan-300 dark:text-cyan-600">
                          <Icon />
                          <h3 className="font-semibold text-white dark:text-slate-950">{item.title}</h3>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-slate-300 dark:text-slate-600">{item.text}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-panel rounded-[1.75rem] p-6"
              >
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">{stat.label}</p>
                <p className="font-display mt-4 text-4xl font-bold text-white dark:text-slate-950">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About