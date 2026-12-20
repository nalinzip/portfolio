import TimelineCard from './TimelineCard';

const Projects = ({ projects }) => {
  const byYear = new Map();
  projects.forEach((project) => {
    const year = project.year.match(/\d{4}$/)?.[0] ?? 'Other';
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year).push(project);
  });
  const groups = [...byYear].sort(([a], [b]) => (Number(b) || 0) - (Number(a) || 0));

  return (
    <section id="projects" className="section activities-section">
      <div className="section-header">
        <h2 className="section-title">Projects</h2>
      </div>

      <div>
        {groups.map(([year, entries]) => (
          <section className="activities-timeline-group" key={year}>
            <h3 className="activities-timeline-label">{year}</h3>
            <div className="activities-list">
              {entries.map((project) => (
                <TimelineCard
                  key={project.id}
                  to={`/project/${project.id}`}
                  title={project.title}
                  period={project.year}
                  role={project.role}
                  description={project.description}
                  tags={project.tech}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default Projects;
