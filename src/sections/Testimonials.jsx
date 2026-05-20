import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa6'
import SectionHeading from '../components/SectionHeading'

const testimonials = [
  {
    name: 'Avery Stone',
    role: 'Founder, Studio North',
    text: 'Nova AI Agency gave our brand a sharper story and a homepage that finally feels premium enough to pitch enterprise clients.',
    initials: 'AS',
  },
  {
    name: 'Maya Chen',
    role: 'Growth Lead, Flux Labs',
    text: 'The combination of motion, structure, and clear CTA flow made the site feel like a product launch instead of a generic brochure.',
    initials: 'MC',
  },
  {
    name: 'Jordan Reed',
    role: 'Creative Director, Nova Studio',
    text: 'The final experience is polished, responsive, and visually memorable. It communicates AI value without feeling cluttered.',
    initials: 'JR',
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="Client feedback that feels credible"
          description="Animated review cards and strong social proof help the page feel real, trustworthy, and suited to conversion-focused presentations."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="glass-panel relative overflow-hidden rounded-[1.75rem] p-6"
            >
              <FaQuoteLeft className="text-3xl text-cyan-300/50" />
              <div className="mt-6 flex items-center gap-1 text-cyan-300">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <FaStar key={starIndex} />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-300 dark:text-slate-700">{testimonial.text}</p>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-cyan-500/20">
                  {testimonial.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-white dark:text-slate-950">{testimonial.name}</h3>
                  <p className="text-sm text-slate-400 dark:text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials