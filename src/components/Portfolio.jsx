import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiExternalLink, FiGithub } from "react-icons/fi"
import SectionHeading from "./SectionHeading"
import { projects, projectFilters } from "../data"
import { slideUp, viewportOnce } from "../utils/motion"

function Portfolio() {
  const [filter, setFilter] = useState("All")

  const filtered = useMemo(() => {
    if (filter === "All") return projects
    return projects.filter((p) => p.category === filter)
  }, [filter])

  return (
    <section id="portfolio" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work"
          subtitle="A mix of frontend builds, product design and brand projects."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-primary text-white"
                  : "border border-white/10 text-accent hover:border-primary hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                variants={slideUp()}
                initial="hidden"
                whileInView="show"
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={viewportOnce}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-3xl border border-white/5 bg-card"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center gap-4 bg-background/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live demo of ${project.title}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white transition-transform hover:scale-110"
                    >
                      <FiExternalLink aria-hidden="true" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub repository of ${project.title}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-transform hover:scale-110"
                    >
                      <FiGithub aria-hidden="true" />
                    </a>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-primary">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-accent">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-3 py-1 text-xs text-accent"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
