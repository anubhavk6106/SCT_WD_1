import { motion } from 'framer-motion'

function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className={`mb-12 flex max-w-3xl flex-col gap-4 ${alignClass}`}
    >
      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/90">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl dark:text-white">
        {title}
      </h2>
      <p className="text-sm leading-7 text-slate-300 sm:text-base dark:text-slate-300">
        {description}
      </p>
    </motion.div>
  )
}

export default SectionHeading