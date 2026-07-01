import { motion } from "framer-motion"
import { slideUp, viewportOnce } from "../utils/motion"

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      variants={slideUp()}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="mx-auto mb-14 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance text-3xl font-bold text-white md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty leading-relaxed text-accent">{subtitle}</p>
      )}
    </motion.div>
  )
}

export default SectionHeading
