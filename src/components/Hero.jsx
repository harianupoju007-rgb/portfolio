import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiArrowRight, FiDownload } from "react-icons/fi"
import { roles } from "../data"
import { staggerContainer, slideUp, scaleIn } from "../utils/motion"

function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length)
    }, 2600)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Animated background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute -left-20 top-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="animate-blob absolute right-0 top-1/2 h-80 w-80 rounded-full bg-primary/10 blur-3xl [animation-delay:3s]" />
        <div className="animate-blob absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-white/5 blur-3xl [animation-delay:6s]" />
      </div>

      <motion.div
        variants={staggerContainer(0.15)}
        initial="hidden"
        animate="show"
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-2"
      >
        <div className="text-center lg:text-left">
          <motion.p
            variants={slideUp()}
            className="mb-4 text-lg font-medium text-accent"
          >
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            variants={slideUp(0.05)}
            className="text-balance text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Alex Rivera
          </motion.h1>

          <motion.div
            variants={slideUp(0.1)}
            className="mt-4 flex h-10 items-center justify-center text-2xl font-semibold text-primary sm:text-3xl lg:justify-start"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roles[index]}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {roles[index]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={slideUp(0.15)}
            className="mx-auto mt-6 max-w-lg text-pretty leading-relaxed text-accent lg:mx-0"
          >
            I design and build premium digital experiences — blending clean code,
            thoughtful UX and striking visuals to help brands stand out.
          </motion.p>

          <motion.div
            variants={slideUp(0.2)}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.button
              type="button"
              onClick={() => scrollTo("portfolio")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white shadow-lg shadow-primary/30 sm:w-auto"
            >
              View Portfolio <FiArrowRight aria-hidden="true" />
            </motion.button>
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white transition-colors hover:border-primary hover:text-primary sm:w-auto"
            >
              <FiDownload aria-hidden="true" /> Download Resume
            </motion.a>
          </motion.div>
        </div>

        {/* Profile image */}
        <motion.div
          variants={scaleIn(0.2)}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-primary/30 blur-2xl" />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-card p-2 shadow-2xl"
            >
              <img
                src="/profile.png"
                alt="Portrait of Alex Rivera"
                loading="lazy"
                className="h-72 w-72 rounded-[1.6rem] object-cover sm:h-80 sm:w-80 lg:h-96 lg:w-96"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="glass absolute -bottom-4 -left-4 rounded-2xl border border-white/10 px-5 py-3 text-center"
            >
              <p className="text-2xl font-bold text-primary">6+</p>
              <p className="text-xs text-accent">Years Experience</p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
