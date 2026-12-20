import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ActivityFilter = ({ label, options, value, onChange }) => (
  <fieldset className="activities-filter-group">
    <legend>{label}</legend>
    {options.map(([option, text]) => (
      <button key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)}>
        {text}
      </button>
    ))}
  </fieldset>
);

const Extracurriculars = ({ extracurriculars }) => {
  const listRef = useRef(null);
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const categories = [...new Set(extracurriculars.map(activity => activity.category))].sort();
  const currentYear = new Date().getFullYear();
  const years = [...new Set(extracurriculars.flatMap(({ startYear, endYear }) =>
    Array.from({ length: (endYear ?? currentYear) - startYear + 1 }, (_, index) => startYear + index)
  ))].sort((a, b) => b - a);
  const matching = extracurriculars.filter(activity =>
    (!category || activity.category === category) &&
    (!year || (activity.startYear <= Number(year) && (activity.endYear ?? currentYear) >= Number(year)))
  );
  const groups = ['Ongoing', ...years].map(label => ({
    label,
    activities: matching.filter(activity => (activity.endYear ?? 'Ongoing') === label),
  })).filter(group => group.activities.length);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('activity-card-entered');
        observer.unobserve(target);
      });
    }, { threshold: 0.12 });

    for (const card of listRef.current.querySelectorAll('.activity-card:not(.activity-card-entered)')) {
      observer.observe(card);
    }
    return () => observer.disconnect();
  }, [extracurriculars, category, year]);

  return (
    <section id="activities" className="section activities-section">
      <div className="section-header">
        <h2 className="section-title">Extracurricular Activities</h2>
      </div>

      <div className="activities-filters">
        <ActivityFilter label="Category" options={[[ '', 'All categories'], ...categories.map(item => [item, item])]}
          value={category} onChange={setCategory} />
        <ActivityFilter label="Year" options={[[ '', 'All years'], ...years.map(item => [String(item), item])]}
          value={year} onChange={setYear} />
        {(category || year) && (
          <button type="button" onClick={() => { setCategory(''); setYear(''); }}>Clear filters</button>
        )}
      </div>
      <p className="activities-count" role="status">
        {matching.length === 0 ? 'No activities match these filters.' :
          `${matching.length} ${matching.length === 1 ? 'activity' : 'activities'}`}
      </p>
      <div className="activities-timeline" ref={listRef}>
        {groups.map(({ label, activities }) => (
          <section className="activities-timeline-group" key={label}>
            <h3 className="activities-timeline-label">{label}</h3>
            <div className="activities-list">
              {activities.map((activity) => (
          <Link 
            key={activity.id} 
            to={`/activity/${activity.id}`}
            className="activity-card"
          >
            <div className="activity-header">
              <span className="activity-period">{activity.period}</span>
              <h4 className="activity-title">{activity.title}</h4>
              <span className="activity-role">{activity.role}</span>
            </div>
            
            <p className="activity-desc">{activity.description}</p>
            
            <ul className="activity-highlights">
              {activity.highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>

            <div className="activity-card-footer">
              <span className="view-more">
                View details <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default Extracurriculars;
