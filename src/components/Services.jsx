import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"
import { services } from "../data"
import { staggerContainer, slideUp, viewportOnce } from "../utils/motion"

function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="What I can do for you"
          subtitle="End-to-end product work — from research and design to production-ready code."
        />

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                variants={slideUp()}
                whileHover={{ y: -8 }}
                className="group rounded-3xl border border-white/5 bg-card p-7 transition-colors hover:border-primary/40"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-accent">
                  {service.description}
                </p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
