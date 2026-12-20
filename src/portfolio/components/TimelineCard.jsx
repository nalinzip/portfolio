import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const TimelineCard = ({ to, title, period, role, description, tags }) => (
  <Link to={to} className="activity-card">
    <div className="activity-header">
      <span className="activity-period">{period}</span>
      <h4 className="activity-title">{title}</h4>
      <span className="activity-role">{role}</span>
    </div>
    <p className="activity-desc">{description}</p>
    <ul className="activity-highlights">
      {tags.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
    <div className="activity-card-footer">
      <span className="view-more">
        View details <ArrowUpRight size={15} aria-hidden="true" />
      </span>
    </div>
  </Link>
);

export default TimelineCard;
