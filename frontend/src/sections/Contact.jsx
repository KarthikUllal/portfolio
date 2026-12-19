
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Mail,
  ExternalLink,
  Phone,
  MessageCircle,
} from 'lucide-react'

export default function Contact({ settings }) {
  const email = settings?.contactEmail || 'hello@example.com'

  const contactPhones = Array.isArray(settings?.contactPhone)
    ? settings.contactPhone.filter((phone) => phone?.trim())
    : settings?.contactPhone
      ? [settings.contactPhone]
      : []

  const socialLinks = settings?.socialLinks || []

  return (
    <footer
      id="contact"
      className="bg-[#0a0a0a] px-5 pt-28 md:px-12 md:pt-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* Contact heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="border-b border-white/15 pb-20"
        >
          <p className="mb-7 text-xs uppercase tracking-[0.3em] text-orange-500">
            03 / Get In Touch
          </p>

          <h2 className="whitespace-pre-line text-6xl font-semibold leading-[1.05] tracking-[-0.06em] text-white md:text-8xl lg:text-[110px]">
            {settings?.contactHeading || "HAVE A\nPROJECT?\nLET'S TALK."}
          </h2>

          <p className="mt-8 max-w-md text-base leading-8 text-white/45">
            {settings?.contactDescription ||
              "Have an idea, a project or just want to connect? Let's turn your vision into something memorable."}
          </p>

          {/* Phone Numbers */}
          {contactPhones.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-10 max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
            >
              <p className="mb-6 text-xs uppercase tracking-[0.25em] text-orange-500">
                Let's Talk
              </p>

              <div className="space-y-6">
                {contactPhones.map((phone, index) => {
                  const phoneLink = phone.replace(/[^\d+]/g, '')
                  const whatsappLink = phone.replace(/\D/g, '')

                  return (
                    <div
                      key={`${phone}-${index}`}
                      className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="mb-2 text-xs text-white/40">
                          CONTACT {index + 1}
                        </p>

                        <a
                          href={`tel:${phoneLink}`}
                          className="text-xl font-semibold tracking-tight text-white transition-colors hover:text-orange-400 md:text-2xl"
                        >
                          {phone}
                        </a>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <a
                          href={`tel:${phoneLink}`}
                          className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-orange-400"
                        >
                          <Phone size={15} />
                          Call Now
                        </a>

                        {whatsappLink && (
                          <a
                            href={`https://wa.me/${whatsappLink}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-white/70 transition-colors hover:border-orange-500 hover:text-orange-400"
                          >
                            <MessageCircle size={15} />
                            WhatsApp
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </motion.div>
          )}

          {/* Email Button */}
          <motion.a
            href={`mailto:${email}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex items-center gap-4 rounded-full bg-orange-500 px-8 py-5 font-semibold text-black transition-colors hover:bg-orange-400"
          >
            <Mail size={19} />
            Send an Email
            <ArrowUpRight size={19} />
          </motion.a>
        </motion.div>

        {/* Footer content */}
        <div className="flex flex-col justify-between gap-10 py-12 md:flex-row md:items-center">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight text-white"
            >
              {settings?.siteName || 'FRAME'}
              <span className="text-orange-500">.</span>
            </a>

            <p className="mt-3 text-sm text-white/40">
              {settings?.footerDescription ||
                'Creating visuals. Telling stories.'}
            </p>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social._key || social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm text-white/60 transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-black"
              >
                {social.platform}
                <ExternalLink size={15} />
              </motion.a>
            ))}
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/35 sm:flex-row">
          <p>
            {settings?.copyrightText ||
              `© ${new Date().getFullYear()} ${settings?.siteName || 'FRAME'}. All rights reserved.`}
          </p>

          <a
            href="#home"
            className="transition-colors hover:text-orange-400"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  )
}
