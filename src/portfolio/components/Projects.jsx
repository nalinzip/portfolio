import { Link } from 'react-router-dom';

const Projects = ({ projects }) => {
  const byYear = new Map();
  projects.forEach((project, index) => {
    const year = project.year.match(/\d{4}$/)?.[0] ?? 'Other';
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year).push({ project, index });
  });
  const groups = [...byYear].sort(([a], [b]) => (Number(b) || 0) - (Number(a) || 0));

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
      </div>

      <div>
        {groups.map(([year, entries]) => (
          <section className="activities-timeline-group" key={year}>
            <h3 className="activities-timeline-label">{year}</h3>
            <div className="projects-list timeline-entries">
              {entries.map(({ project, index }) => (
                <Link
                  key={project.id}
                  to={`/project/${project.id}`}
                  className="project-card"
                >
                  <div className="project-header">
                    <div>
                      <span className="project-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h4 className="project-title">{project.title}</h4>
                    </div>
                    <span className="project-year">{project.year}</span>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech">
                    {project.tech.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-line" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default Projects;
