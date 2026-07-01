import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiMenu, FiX, FiDownload } from "react-icons/fi"
import { navLinks } from "../data"

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map((l) => document.getElementById(l.id))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    sections.forEach((s) => s && observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    // <motion.header
    //   initial={{ y: -80, opacity: 0 }}
    //   animate={{ y: 0, opacity: 1 }}
    //   transition={{ duration: 0.6, ease: "easeOut" }}
    //   className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
    //     scrolled ? "glass border-b border-black/5 py-3" : "bg-transparent py-5"
    //   }`}
    // >
   <motion.header
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    scrolled
      ? "bg-black/90 backdrop-blur-lg border-b border-white/10 py-3"
      : "bg-black py-5"
  }`}

>
      <nav className="mx-auto grid max-w-7xl grid-cols-3 items-center px-6 lg:px-8">
  {/* Logo */}
  <div className="justify-self-start">
    <button
      type="button"
      onClick={() => handleClick("home")}
      className="flex items-center gap-2 text-xl font-bold tracking-tight"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-extrabold text-whte">
        A
      </span>

      <span>
        Alex<span className="text-primary">.</span>
      </span>
    </button>
  </div>

  {/* Center Navigation */}
  <ul className="hidden justify-self-center md:flex items-center gap-8">
    {navLinks.map((link) => (
      <li key={link.id}>
        <button
          onClick={() => handleClick(link.id)}
          className={`text-sm font-medium transition-colors ${
            active === link.id
              ? "text-primary"
              : "text-accent hover:text-black"
          }`}
        >
          {link.title}
        </button>
      </li>
    ))}
  </ul>

  {/* Right Side */}
  <div className="justify-self-end flex items-center gap-4">
    <motion.a
      href="/resume.pdf"
      download
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="hidden md:flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30"
    >
      <FiDownload />
      Resume
    </motion.a>

    <button
      type="button"
      onClick={() => setOpen((o) => !o)}
      className="text-2xl text-black md:hidden"
    >
      {open ? <FiX /> : <FiMenu />}
    </button>
  </div>
</nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <ul className="mx-6 mt-3 flex flex-col gap-1 rounded-2xl border border-black/5 bg-card p-4">
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleClick(link.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                        active === link.id
                          ? "bg-primary/10 text-primary"
                          : "text-accent hover:bg-black/5 hover:text-black"
                      }`}
                    >
                      <Icon aria-hidden="true" /> {link.title}
                    </button>
                  </li>
                )
              })}
              <li>
                <a
                  href="/resume.pdf"
                  download
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-black"
                >
                  <FiDownload aria-hidden="true" /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
