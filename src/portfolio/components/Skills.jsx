const CATEGORY_LABELS = {
  languages: 'Programming Languages',
  frameworks: 'Frameworks',
  databases: 'Databases',
  ai: 'AI/ML & Analytics',
  tools: 'Cloud & Developer Tools',
  design: 'Design'
};

const Skills = ({ skills }) => {
  return (
    <section className="section skills-section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="skills-title">Technical Skills</h2>
      <dl className="skills-list">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="skill-row">
            <dt>{CATEGORY_LABELS[category] ?? category}</dt>
            <dd>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
