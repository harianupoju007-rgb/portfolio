import { motion } from "framer-motion"
import SectionHeading from "./SectionHeading"
import { skillGroups } from "../data"
import { staggerContainer, slideUp, viewportOnce } from "../utils/motion"

function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to bring ideas to life"
          subtitle="A blend of development and design skills sharpened over the years."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              variants={staggerContainer()}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="rounded-3xl border border-white/5 bg-card p-6 md:p-8"
            >
              <h3 className="mb-6 text-xl font-semibold text-white">
                {group.category}
              </h3>
              <div className="flex flex-col gap-6">
                {group.skills.map((skill) => {
                  const Icon = skill.icon
                  return (
                    <motion.div key={skill.name} variants={slideUp()}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="flex items-center gap-2 text-sm font-medium text-white">
                          <Icon
                            aria-hidden="true"
                            style={{ color: skill.color }}
                            className="text-lg"
                          />
                          {skill.name}
                        </span>
                        <span className="text-sm text-accent">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={viewportOnce}
                          transition={{ duration: 1.1, ease: "easeOut" }}
                          className="h-full rounded-full bg-primary"
                        />
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
