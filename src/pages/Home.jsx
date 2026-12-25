
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="welcome">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Shoaib Pathan</span>
        </h1>

        <h2>
          Python Backend Developer
        </h2>

        <h3 className="hero-experience">
          5+ Years of Professional Experience
        </h3>

        <p className="description">
          I specialize in building scalable backend applications,
          REST APIs and reliable web solutions using Python,
          Django, Django REST Framework, Flask and FastAPI.

          Experienced in database optimization, authentication,
          caching, asynchronous processing and cloud technologies.
        </p>

        <div className="hero-tech">
          <span>Python</span>
          <span>Django</span>
          <span>DRF</span>
          <span>FastAPI</span>
          <span>MySQL</span>
          <span>Redis</span>
          <span>Docker</span>
        </div>

        <div className="hero-buttons">

          <Link to="/projects" className="primary-button">
            View My Projects
          </Link>

          <Link to="/contact" className="secondary-button">
            Contact Me
          </Link>

          <a
            href="/Shoaib_Python_CV_Resume_2026-12-25.pdf"
            download="Shoaib_Pathan_Resume.pdf"
            className="hero-button"
          >
            Download Resume
          </a>


            <a
                href="https://www.linkedin.com/in/shoaib-pathan/"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
                >
                LinkedIn Profile
                </a>

                <a
                href="https://github.com/shoaib-pathan2411"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-button"
                >
                GitHub Profile
            </a>


        </div>

      </div>
    </section>
  )
}

export default Home
