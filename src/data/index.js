import {
  FiHome,
  FiUser,
  FiCode,
  FiBriefcase,
  FiLayers,
  FiMail,
} from "react-icons/fi"
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaFigma,
  FaPenNib,
  FaPalette,
  FaBezierCurve,
} from "react-icons/fa"
import { SiJavascript, SiTailwindcss } from "react-icons/si"
import {
  FiMonitor,
  FiSmartphone,
  FiPenTool,
  FiTrendingUp,
  FiImage,
  FiFeather,
} from "react-icons/fi"

export const navLinks = [
  { id: "home", title: "Home", icon: FiHome },
  { id: "about", title: "About", icon: FiUser },
  { id: "skills", title: "Skills", icon: FiCode },
  { id: "portfolio", title: "Portfolio", icon: FiLayers },
  { id: "experience", title: "Experience", icon: FiBriefcase },
  { id: "contact", title: "Contact", icon: FiMail },
]

export const roles = ["Frontend Developer", "UI/UX Designer", "Graphic Designer"]

export const stats = [
  { label: "Projects", value: 84, suffix: "+" },
  { label: "Experience", value: 6, suffix: " yrs" },
  { label: "Clients", value: 42, suffix: "+" },
  { label: "Designs", value: 150, suffix: "+" },
]

export const timeline = [
  {
    year: "2015 — 2019",
    title: "B.Sc. in Computer Science",
    place: "University of Design & Tech",
    type: "Education",
  },
  {
    year: "2019 — 2021",
    title: "Junior Frontend Developer",
    place: "Pixelbyte Studio",
    type: "Experience",
  },
  {
    year: "2021 — Now",
    title: "Product Designer & Developer",
    place: "Freelance / Remote",
    type: "Passion",
  },
]

export const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 95, icon: FaReact, color: "#61DAFB" },
      { name: "JavaScript", level: 92, icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML", level: 98, icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", level: 94, icon: FaCss3Alt, color: "#1572B6" },
      { name: "Tailwind", level: 96, icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Git", level: 88, icon: FaGitAlt, color: "#F05032" },
    ],
  },
  {
    category: "Design",
    skills: [
      { name: "Figma", level: 93, icon: FaFigma, color: "#F24E1E" },
      { name: "Adobe XD", level: 85, icon: FaBezierCurve, color: "#FF61F6" },
      { name: "Photoshop", level: 82, icon: FaPalette, color: "#31A8FF" },
      { name: "Illustrator", level: 80, icon: FaPenNib, color: "#FF9A00" },
    ],
  },
]

export const services = [
  {
    icon: FiMonitor,
    title: "Frontend Development",
    description:
      "Building fast, scalable and pixel-perfect interfaces with React and modern tooling.",
  },
  {
    icon: FiSmartphone,
    title: "Responsive Websites",
    description:
      "Fluid layouts that look and feel flawless across mobile, tablet and desktop screens.",
  },
  {
    icon: FiPenTool,
    title: "UI Design",
    description:
      "Crafting clean, consistent visual systems with strong hierarchy and delightful detail.",
  },
  {
    icon: FiFeather,
    title: "UX Design",
    description:
      "Research-driven flows and wireframes that make products intuitive and enjoyable.",
  },
  {
    icon: FiImage,
    title: "Graphic Design",
    description:
      "Bold visuals, illustrations and marketing assets that make your brand stand out.",
  },
  {
    icon: FiTrendingUp,
    title: "Brand Identity",
    description:
      "Logos, style guides and social media kits that keep your brand cohesive everywhere.",
  },
]

export const projectFilters = ["All", "Frontend", "UI", "UX", "Graphic Design"]

export const projects = [
  {
    id: 1,
    title: "Nova Analytics Dashboard",
    category: "Frontend",
    description:
      "A real-time analytics dashboard with dynamic charts and dark theme.",
    image: "/projects/project-1.png",
    tech: ["React", "Tailwind", "Charts"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    id: 2,
    title: "Lumen Banking App UI",
    category: "UI",
    description:
      "Modern mobile banking interface with a focus on clarity and trust.",
    image: "/projects/project-2.png",
    tech: ["Figma", "UI Kit", "Prototype"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    id: 3,
    title: "Orbit Travel UX Study",
    category: "UX",
    description:
      "End-to-end UX research and flows for a travel booking experience.",
    image: "/projects/project-3.png",
    tech: ["Research", "Wireframe", "Flows"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    id: 4,
    title: "Ember Brand Identity",
    category: "Graphic Design",
    description:
      "A complete brand identity system including logo, colors and typography.",
    image: "/projects/project-4.png",
    tech: ["Illustrator", "Branding", "Logo"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    id: 5,
    title: "Pulse E-Commerce Store",
    category: "Frontend",
    description:
      "A performant storefront with cart, filtering and smooth animations.",
    image: "/projects/project-5.png",
    tech: ["React", "Framer Motion", "API"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    id: 6,
    title: "Zenith Landing Page UI",
    category: "UI",
    description:
      "A premium SaaS landing page concept with bold gradients and cards.",
    image: "/projects/project-6.png",
    tech: ["Figma", "Landing", "UI"],
    github: "https://github.com",
    demo: "https://example.com",
  },
]

export const experiences = [
  {
    role: "Product Designer & Developer",
    company: "Freelance / Remote",
    duration: "2021 — Present",
    description:
      "Partnering with startups worldwide to design and ship polished web products end to end.",
  },
  {
    role: "Frontend Developer",
    company: "Pixelbyte Studio",
    duration: "2019 — 2021",
    description:
      "Built responsive marketing sites and internal tools using React and modern CSS.",
  },
  {
    role: "UI/UX Design Intern",
    company: "Creative Lab Agency",
    duration: "2018 — 2019",
    description:
      "Supported the design team on client projects, prototypes and brand explorations.",
  },
]

export const testimonials = [
  {
    name: "Sophia Bennett",
    role: "Founder, Nova Labs",
    rating: 5,
    avatar: "/avatars/avatar-1.png",
    text: "Absolutely brilliant work. The attention to detail and animation polish took our product to another level.",
  },
  {
    name: "Marcus Lee",
    role: "CTO, Pulse Commerce",
    rating: 5,
    avatar: "/avatars/avatar-2.png",
    text: "One of the most reliable developers I've worked with. Clean code, great communication, on time.",
  },
  {
    name: "Elena Rossi",
    role: "PM, Orbit Travel",
    rating: 5,
    avatar: "/avatars/avatar-3.png",
    text: "The UX research reshaped our booking flow entirely. Conversions jumped within the first month.",
  },
]

export const socials = [
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { name: "GitHub", url: "https://github.com", icon: "github" },
  { name: "Behance", url: "https://behance.net", icon: "behance" },
  { name: "Dribbble", url: "https://dribbble.com", icon: "dribbble" },
  { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
]
