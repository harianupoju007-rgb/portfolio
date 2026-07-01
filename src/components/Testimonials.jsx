import { motion } from "framer-motion"
import { FiStar } from "react-icons/fi"
import SectionHeading from "./SectionHeading"
import { testimonials } from "../data"
import { staggerContainer, slideUp, viewportOnce } from "../utils/motion"

function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          subtitle="Feedback from the people I've had the pleasure of working with."
        />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.article
              key={t.name}
              variants={slideUp()}
              whileHover={{ y: -8 }}
              className="glass rounded-3xl border border-white/10 p-7"
            >
              <div className="mb-4 flex gap-1 text-primary">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FiStar key={i} aria-hidden="true" fill="currentColor" />
                ))}
                <span className="sr-only">{t.rating} out of 5 stars</span>
              </div>
              <p className="text-sm leading-relaxed text-white/90">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={`Photo of ${t.name}`}
                  loading="lazy"
                  className="h-12 w-12 rounded-full border border-white/10 object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-accent">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
