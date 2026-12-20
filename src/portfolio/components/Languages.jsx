const Languages = ({ languageTests }) => {
  return (
    <section id="languages" className="section languages-section">
      <div className="section-header">
        <h2 className="languages-title">Languages</h2>
      </div>

      <dl className="lang-list">
        {languageTests.map((test) => (
          <div key={test.name} className="lang-row">
            <dt className="lang-name">{test.name}</dt>
            <dd className="lang-level">
              <span>{test.level}</span>
              {test.credential && <span className="lang-credential">{test.credential}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Languages;
