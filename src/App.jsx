import Navbar from './components/Navbar'
import Home from './components/Home'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <div className="bg-gradient-to-br from-purple-dark via-purple-mid to-purple-900 min-h-screen text-white">
      <Navbar />
      <Home />
      <Skills />
      <Contact />
    </div>
  )
}

export default App
