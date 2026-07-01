import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiSend, FiMail, FiMapPin, FiPhone, FiCheckCircle } from "react-icons/fi"
import SectionHeading from "./SectionHeading"
import SocialIcons from "./SocialIcons"
import { slideUp, viewportOnce } from "../utils/motion"

const initialForm = { name: "", email: "", subject: "", message: "" }

const contactInfo = [
  { icon: FiMail, label: "Email", value: "hello@alexrivera.dev" },
  { icon: FiPhone, label: "Phone", value: "+1 (555) 012-3456" },
  { icon: FiMapPin, label: "Location", value: "Remote — Worldwide" },
]

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm(initialForm)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          subtitle="Have a project in mind or just want to say hi? Drop me a message."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <motion.div
            variants={slideUp()}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex flex-col gap-6"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon
              return (
                <div key={info.label} className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-accent">
                      {info.label}
                    </p>
                    <p className="font-medium text-white">{info.value}</p>
                  </div>
                </div>
              )
            })}

            <div className="mt-2">
              <p className="mb-3 text-sm font-medium text-white">Follow me</p>
              <SocialIcons />
            </div>
          </motion.div>

          <motion.form
            variants={slideUp(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/5 bg-card p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-accent">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-accent/60 focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-accent">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  className="rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-accent/60 focus:border-primary"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <label htmlFor="subject" className="text-sm text-accent">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                className="rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-accent/60 focus:border-primary"
              />
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-accent">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="resize-none rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-accent/60 focus:border-primary"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white shadow-lg shadow-primary/30"
            >
              <FiSend aria-hidden="true" /> Send Message
            </motion.button>

            <AnimatePresence>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center justify-center gap-2 text-sm text-primary"
                >
                  <FiCheckCircle aria-hidden="true" /> Thanks! Your message has been
                  sent.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
