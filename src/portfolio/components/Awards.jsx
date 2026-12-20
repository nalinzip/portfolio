import { Link } from 'react-router-dom';

const Awards = ({ awards }) => {
  const byYear = new Map();
  for (const award of awards) {
    const year = award.date.match(/\d{4}$/)?.[0] ?? 'Other';
    if (!byYear.has(year)) byYear.set(year, []);
    byYear.get(year).push(award);
  }
  const groups = [...byYear].sort(([a], [b]) => (Number(b) || 0) - (Number(a) || 0));

  return (
    <section id="awards" className="awards-section">
      <div className="awards-inner">
        <div className="awards-heading">
          <span className="awards-kicker">Awards</span>
          <h2 className="awards-title">Awards & Recognition</h2>
        </div>

        <div>
          {groups.map(([year, entries]) => (
            <section className="activities-timeline-group" key={year}>
              <h3 className="activities-timeline-label">{year}</h3>
              <div className="awards-list timeline-entries">
                {entries.map((award) => {
                  const content = (
                    <>
                      <div>
                        <h4 className="award-title">{award.title}</h4>
                        <p className="award-org">{award.organization}</p>
                      </div>
                      <span className="award-date">{award.date}</span>
                    </>
                  );

                  return award.to ? (
                    <Link className="award-row award-link" to={award.to} key={`${award.title}-${award.date}`}>
                      {content}
                    </Link>
                  ) : (
                    <article className="award-row" key={`${award.title}-${award.date}`}>
                      {content}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awards;
