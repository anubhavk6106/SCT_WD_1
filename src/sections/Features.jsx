import { motion } from 'framer-motion'
import { FaBolt, FaMobileScreen, FaRobot, FaShieldHalved, FaWandMagicSparkles } from 'react-icons/fa6'
import SectionHeading from '../components/SectionHeading'

const features = [
  {
    icon: FaBolt,
    title: 'Fast Performance',
    text: 'Lightweight sections, smooth motion, and optimized layout choices keep the experience sharp.',
  },
  {
    icon: FaRobot,
    title: 'AI Integration',
    text: 'Present AI capability clearly through thoughtful messaging and premium product-style visuals.',
  },
  {
    icon: FaMobileScreen,
    title: 'Responsive Design',
    text: 'Fluid layouts adapt cleanly across phones, tablets, laptops, and wide desktop screens.',
  },
  {
    icon: FaShieldHalved,
    title: 'Secure Systems',
    text: 'Forms, content structure, and implementation patterns stay clean and production-friendly.',
  },
  {
    icon: FaWandMagicSparkles,
    title: 'Modern UI',
    text: 'Glassmorphism panels, gradient lighting, and neon accents create a premium startup feel.',
  },
]

function Features() {
  return (
    <section id="features" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Features"
          title="Built for speed, clarity, and trust"
          description="The site architecture balances cinematic presentation with practical UX patterns so it feels like a real client-ready agency homepage."
        />

        <div className="grid gap-5 lg:grid-cols-5">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass-panel rounded-[1.75rem] p-6 lg:col-span-1"
              >
                <div className="inline-flex rounded-2xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 p-4 text-2xl text-cyan-300">
                  <Icon />
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-white dark:text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300 dark:text-slate-600">{feature.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features