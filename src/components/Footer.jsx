import SocialIcons from "./SocialIcons"
import { navLinks } from "../data"

function Footer() {
  const year = new Date().getFullYear()

  const handleClick = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="border-t border-white/5 bg-card/50">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <button
              type="button"
              onClick={() => handleClick("home")}
              className="flex items-center gap-2 text-xl font-bold"
              aria-label="Go to home"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary font-extrabold text-white">
                A
              </span>
              <span>
                Alex<span className="text-primary">.</span>
              </span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-accent">
              Frontend developer and designer crafting premium digital
              experiences for brands worldwide.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleClick(link.id)}
                    className="text-sm text-accent transition-colors hover:text-primary"
                  >
                    {link.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <SocialIcons />
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-sm text-accent">
          <p>&copy; {year} Alex Rivera. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
