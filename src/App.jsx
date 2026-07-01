import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Services from "./components/Services"
import Portfolio from "./components/Portfolio"
import Experience from "./components/Experience"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
     <>
      {/* Navbar Background */}
      <div className="bg-black text-white">
        <Navbar />
      </div>

      {/* Page Background */}
      <div className="min-h-screen bg-gray-900 text-white">
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Portfolio />
          <Experience />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
