
function Projects() {
  const projects = [
    {
      name: "LifeLine Hospital Management System",
      type: "Personal Project",
      description:
        "A full-stack hospital management application for managing patients, appointments, pharmacy and billing.",
      technologies:
        "Django, DRF, React, MySQL, JWT Authentication, Authorization, CI/CD, Monitoring, Logging, Security and Performance Optimization.",
      github:
        "https://github.com/shoaib-pathan2411/Lifeline-Hospital-Management-System"
    },
    {
      name: "MyFuel",
      type: "Professional Experience",
      description:
        "A fuel ordering and delivery management system with order tracking, pricing and delivery workflows.",
      technologies:
        "Python, Django, DRF, PostgreSQL, React, Redux, Material UI, Redis, Celery, GCP, JWT, Docker, CI/CD and Performance Optimization."
    },
    {
      name: "7G Industrial Monitoring",
      type: "Professional Experience",
      description:
        "An industrial monitoring and compliance platform with dashboards, reports and role-based access.",
      technologies:
        "Python, FastAPI, MySQL, Dependency Injection, Multithreading, AsyncIO, JWT, Docker, CI/CD and Performance Optimization."
    },
    {
      name: "Veena Tours & Travels",
      type: "Professional Experience",
      description:
        "A travel agency management system with booking, payment and customer management workflows.",
      technologies:
        "Python, Django, DRF, MySQL"
    }
  ]

  return (
    <section className="projects">
      <div className="projects-content">
        {/* <p className="section-label">MY WORK</p> */}

        <h2>My <span>Projects</span></h2>

        <p className="projects-description">
          Personal projects and professional backend systems I have worked on.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>

              <span className="project-type">
                {project.type}
              </span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                <strong>Technologies:</strong> {project.technologies}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View on GitHub →
                </a>
              )}

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
