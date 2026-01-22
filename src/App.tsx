import Header from './components/Header'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Tools from './components/Tools'
import SoftSkills from './components/SoftSkills'
import Publications from './components/Publications'
import Languages from './components/Languages'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Education />
        <Skills />
        <Tools />
        <SoftSkills />
        <Languages />
        <Publications />
      </main>
      <Footer />
    </div>
  )
}

export default App
