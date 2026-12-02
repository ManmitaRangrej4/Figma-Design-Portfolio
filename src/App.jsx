import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Experiments from './components/Experiments.jsx'
import UXLearning from './components/UXLearning.jsx'
import Learning from './components/Learning.jsx'
import Tools from './components/Tools.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experiments />
        <UXLearning />
        <Learning />
        <Tools />
      </main>
      <Footer />
    </>
  )
}
