import { motion } from "framer-motion"
import {
  FaLinkedinIn,
  FaGithub,
  FaBehance,
  FaDribbble,
  FaInstagram,
} from "react-icons/fa"
import { socials } from "../data"

const iconMap = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  behance: FaBehance,
  dribbble: FaDribbble,
  instagram: FaInstagram,
}

function SocialIcons({ className = "" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {socials.map((social) => {
        const Icon = iconMap[social.icon]
        return (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            whileHover={{ scale: 1.15, y: -3 }}
            whileTap={{ scale: 0.9 }}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-card text-accent transition-colors hover:border-primary hover:text-primary"
          >
            <Icon aria-hidden="true" />
          </motion.a>
        )
      })}
    </div>
  )
}

export default SocialIcons
