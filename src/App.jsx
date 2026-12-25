// Trigger fresh Vercel deployment
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

import './App.css'

function App() {
  return (
    <BrowserRouter>

      <div className="portfolio">

        {/* Navbar */}
        <nav className="navbar">

          <h2 className="logo">
            Shoaib<span>.</span>
          </h2>

          <ul className="nav-links">

            <li>
              <NavLink to="/">Home</NavLink>
            </li>

            <li>
              <NavLink to="/about">About</NavLink>
            </li>

            <li>
              <NavLink to="/skills">Skills</NavLink>
            </li>

            <li>
              <NavLink to="/projects">Projects</NavLink>
            </li>

            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>

          </ul>

          <NavLink to="/contact" className="nav-button">
            Let's Talk
          </NavLink>

        </nav>

        {/* Page Routes */}
        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/skills" element={<Skills />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/contact" element={<Contact />} />

        </Routes>
        <footer className="footer">
          <p>© 2026 Shoaib Pathan. All rights reserved.</p>
          <p>Python Software Developer</p>
        </footer>

      </div>

    </BrowserRouter>
  )
}

export default App
