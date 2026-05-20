import { motion } from 'framer-motion'
import {
  FaBrain,
  FaCloudArrowUp,
  FaCode,
  FaMagnifyingGlass,
  FaPalette,
  FaRobot,
} from 'react-icons/fa6'
import SectionHeading from '../components/SectionHeading'

const services = [
  {
    icon: FaBrain,
    title: 'AI Automation',
    description: 'Automate repetitive workflows and create smarter digital operations that scale with your team.',
  },
  {
    icon: FaCode,
    title: 'Web Development',
    description: 'Build fast, modern websites and landing pages with clean architecture and premium performance.',
  },
  {
    icon: FaPalette,
    title: 'UI/UX Design',
    description: 'Deliver polished interfaces that feel high-end, intuitive, and conversion focused.',
  },
  {
    icon: FaMagnifyingGlass,
    title: 'SEO Optimization',
    description: 'Improve discoverability with technical SEO, content structure, and performance-first implementation.',
  },
  {
    icon: FaRobot,
    title: 'AI Chatbots',
    description: 'Deploy intelligent assistants that qualify leads, answer questions, and boost support efficiency.',
  },
  {
    icon: FaCloudArrowUp,
    title: 'Cloud Solutions',
    description: 'Design reliable cloud-ready systems for secure deployments, storage, and scalable growth.',
  },
]

function Services() {
  return (
    <section id="services" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="Everything a modern AI startup site needs"
          description="A premium service stack tailored for agencies, founders, and freelance clients who want strong positioning and measurable results."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/10 transition-all duration-300 hover:border-cyan-400/30 dark:border-slate-200/60 dark:bg-white/80"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.14),transparent_35%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-2xl text-cyan-300 shadow-lg shadow-cyan-500/10 transition group-hover:scale-110">
                    <Icon />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-white dark:text-slate-950">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300 dark:text-slate-600">{service.description}</p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services