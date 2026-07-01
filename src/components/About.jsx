import { motion } from "framer-motion"
import { FiAward, FiBriefcase, FiHeart } from "react-icons/fi"
import SectionHeading from "./SectionHeading"
import Counter from "./Counter"
import { stats, timeline } from "../data"
import { staggerContainer, slideUp, viewportOnce } from "../utils/motion"

const typeIcon = {
  Education: FiAward,
  Experience: FiBriefcase,
  Passion: FiHeart,
}

function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="Turning ideas into refined experiences"
          subtitle="A designer-developer hybrid obsessed with detail, motion and craft."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            variants={slideUp()}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <p className="leading-relaxed text-accent">
              I&apos;m Alex, a frontend developer and UI/UX designer with 6+ years
              of experience building products that feel effortless. I bridge the
              gap between design and engineering — shipping interfaces that are
              both beautiful and rock-solid.
            </p>
            <p className="mt-4 leading-relaxed text-accent">
              From startups to established brands, I&apos;ve helped teams launch
              faster with reusable design systems, clean React code and delightful
              micro-interactions.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/5 bg-card p-5 text-center"
                >
                  <p className="text-3xl font-bold text-primary">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-sm text-accent">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.ol
            variants={staggerContainer()}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative ml-4 border-l border-white/10"
          >
            {timeline.map((item) => {
              const Icon = typeIcon[item.type]
              return (
                <motion.li
                  key={item.title}
                  variants={slideUp()}
                  className="mb-8 ml-8 last:mb-0"
                >
                  <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white ring-4 ring-background">
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="rounded-2xl border border-white/5 bg-card p-5">
                    <span className="text-xs font-medium uppercase tracking-wider text-primary">
                      {item.year}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-accent">{item.place}</p>
                  </div>
                </motion.li>
              )
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}

export default About
