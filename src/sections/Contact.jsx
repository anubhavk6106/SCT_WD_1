import { motion } from 'framer-motion'
import { FaGithub, FaInstagram, FaLinkedinIn, FaPaperPlane, FaXTwitter } from 'react-icons/fa6'
import SectionHeading from '../components/SectionHeading'

const contactCards = [
  { label: 'Email', value: 'hello@novaagency.ai' },
  { label: 'Phone', value: '+1 (555) 010-2048' },
  { label: 'Location', value: 'Remote Worldwide' },
]

const socials = [FaGithub, FaLinkedinIn, FaInstagram, FaXTwitter]

function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Ready to launch your next premium web experience?"
          description="A polished contact section with a clean form, strong hierarchy, and social links that make the site feel complete and client-ready."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-[2rem] p-8"
          >
            <h3 className="font-display text-2xl font-bold text-white dark:text-slate-950">Let’s build something sharp.</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300 dark:text-slate-600">
              Use this form to request a website build, redesign, AI automation sprint, or a full brand refresh.
            </p>

            <div className="mt-8 space-y-4">
              {contactCards.map((card) => (
                <div key={card.label} className="rounded-3xl border border-white/10 bg-white/5 p-4 dark:border-slate-200/60 dark:bg-white/70">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{card.label}</p>
                  <p className="mt-2 text-sm font-medium text-white dark:text-slate-950">{card.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              {socials.map((Icon, index) => (
                <a
                  key={index}
                  href="#home"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 dark:border-slate-300/50 dark:bg-white/80 dark:text-slate-900"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-[2rem] p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block sm:col-span-1">
                <span className="mb-2 block text-sm font-medium text-slate-300 dark:text-slate-700">Full Name</span>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 dark:border-slate-200/60 dark:bg-white/80 dark:text-slate-950 dark:placeholder:text-slate-400"
                />
              </label>

              <label className="block sm:col-span-1">
                <span className="mb-2 block text-sm font-medium text-slate-300 dark:text-slate-700">Email</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 dark:border-slate-200/60 dark:bg-white/80 dark:text-slate-950 dark:placeholder:text-slate-400"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium text-slate-300 dark:text-slate-700">Project Type</span>
                <input
                  type="text"
                  placeholder="Website redesign, AI automation, landing page..."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 dark:border-slate-200/60 dark:bg-white/80 dark:text-slate-950 dark:placeholder:text-slate-400"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="mb-2 block text-sm font-medium text-slate-300 dark:text-slate-700">Message</span>
                <textarea
                  rows="6"
                  placeholder="Tell us about your goals, timeline, and style preference."
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 dark:border-slate-200/60 dark:bg-white/80 dark:text-slate-950 dark:placeholder:text-slate-400"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-4 text-sm font-semibold text-white shadow-xl shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              Send Message
              <FaPaperPlane />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact