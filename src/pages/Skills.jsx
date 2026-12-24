
function Skills() {
  const skillCategories = [
    {
      title: "Languages & Frameworks",
      skills: "Python, Django, Django REST Framework, Flask, FastAPI"
    },
    {
      title: "Backend Development",
      skills: "REST APIs, Django ORM, Authentication, Authorization, RBAC, SQLAlchemy, API Integration"
    },
    {
      title: "Data Processing & Analysis",
      skills: "Pandas, NumPy"
    },
    {
      title: "AI & LLM Integration",
      skills: "OpenAI APIs, Large Language Model (LLM) API Integration"
    },
    {
      title: "Databases",
      skills: "MySQL, PostgreSQL, MongoDB, Database Design, Indexing, Query Optimization"
    },
    {
      title: "Caching & Asynchronous Processing",
      skills: "Redis, Celery, Multithreading, Asyncio, Multiprocessing"
    },
    {
      title: "Tools & Cloud",
      skills: "Git, GitHub, Docker, AWS (S3, RDS), GCP (Cloud Monitoring, Logging), CI/CD"
    },
    {
      title: "Frontend Development",
      skills: "React.js, HTML, CSS, JavaScript"
    },
    {
      title: "Other Skills",
      skills: "Debugging, Unit Testing, Agile/Scrum, Django Admin, Flask Admin"
    }
  ]

  return (
    <section className="skills">
      <div className="skills-content">

        <p className="section-label">MY EXPERTISE</p>

        <h2>Technical <span>Skills</span></h2>

        <p className="skills-description">
          My technical skills and tools across backend development,
          databases, cloud technologies and modern web applications.
        </p>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.title}>

              <h3>{category.title}</h3>

              <p className="skill-category-description">
                {category.skills}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills
