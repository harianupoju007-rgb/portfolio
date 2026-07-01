import { motion } from "framer-motion"
import { FiBriefcase } from "react-icons/fi"
import SectionHeading from "./SectionHeading"
import { experiences } from "../data"
import { staggerContainer, slideUp, viewportOnce } from "../utils/motion"

function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Experience"
          title="My professional journey"
          subtitle="Roles and teams that shaped how I design and build today."
        />

        <motion.ol
          variants={staggerContainer()}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative ml-4 border-l border-white/10"
        >
          {experiences.map((exp) => (
            <motion.li
              key={exp.role}
              variants={slideUp()}
              className="mb-10 ml-8 last:mb-0"
            >
              <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white ring-4 ring-background">
                <FiBriefcase aria-hidden="true" />
              </span>
              <div className="rounded-2xl border border-white/5 bg-card p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {exp.duration}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-accent">
                  {exp.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-accent">
                  {exp.description}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}

export default Experience
