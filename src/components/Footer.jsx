import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const socialIcons = [FaGithub, FaLinkedinIn, FaInstagram, FaXTwitter]

function Footer() {
  return (
    <footer className="px-4 pb-8 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-display text-2xl font-bold text-white dark:text-slate-950">Nova AI Agency</p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 dark:text-slate-600">
                Modern AI web experiences for founders, agencies, and freelance clients who want a site that feels
                premium, fast, and conversion-ready.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialIcons.map((Icon, index) => (
                <a
                  key={index}
                  href="#home"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 dark:border-slate-300/50 dark:bg-white/80 dark:text-slate-900"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-2 lg:grid-cols-[1fr_auto] lg:items-center dark:border-slate-200/60">
            <div className="flex flex-wrap gap-4 text-sm text-slate-300 dark:text-slate-600">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href} className="transition hover:text-cyan-300 dark:hover:text-cyan-700">
                  {link.label}
                </a>
              ))}
            </div>

            <p className="text-sm text-slate-400 dark:text-slate-500">
              © 2026 Nova AI Agency. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer