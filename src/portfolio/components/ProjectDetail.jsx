import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(null);

  if (!project) {
    return (
      <div className="act-detail">
        <div className="act-detail__inner">
          <Link to="/" className="act-back">← Back to home</Link>
          <h1>Project not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="act-detail">
      <div className="act-detail__inner">
        <Link to="/#projects" className="act-back">← Back to projects</Link>
        
        <header className="act-header">
          <div className="act-header__meta">
            {project.role && <span className="act-header__role">{project.role}</span>}
            <span className="act-header__period">{project.year}</span>
          </div>
          <h1 className="act-header__title">{project.title}</h1>
          <p className="act-header__desc">{project.description}</p>
          
          <div className="act-header__tags">
            {project.tech.map(tech => (
              <span key={tech} className="act-tag">{tech}</span>
            ))}
          </div>
        </header>

        {/* Link Buttons */}
        {project.links && project.links.length > 0 && (
          <div className="act-links">
            {project.links.map((link, index) => (
              <a 
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {/* Image Gallery */}
        {project.images && project.images.length > 0 && (
          <div className="act-gallery">
            <h2 className="act-gallery__label">Gallery</h2>
            <div className="act-gallery__grid">
              {project.images.map((image, index) => (
                <div 
                  key={index} 
                  className="act-gallery__item"
                  onClick={() => setSelectedImage(image)}
                >
                  <img 
                    src={image.url} 
                    alt={image.caption || `Project image ${index + 1}`}
                    onError={(e) => e.target.style.display = 'none'}
                  />
                  {image.caption && (
                    <span className="project-gallery-caption">{image.caption}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <section className="act-section">
            <h2 className="act-section__label">Overview</h2>
            <p className="act-section__text">{project.details.overview}</p>
          </section>

          <section className="act-section">
            <h2 className="act-section__label">{project.details.featuresHeading ?? 'Key Features'}</h2>
            <ul className="act-list">
              {project.details.features.map((feature, index) => (
                <li key={index}><span className="act-list__icon" aria-hidden="true">→</span>{feature}</li>
              ))}
            </ul>
          </section>

          {(project.details.challenges || project.details.learnings) && (
            <div className="act-grid">
              {project.details.challenges && (
                <section className="act-section">
                  <h2 className="act-section__label">Challenges</h2>
                  <p className="act-section__text">{project.details.challenges}</p>
                </section>
              )}
              {project.details.learnings && (
                <section className="act-section">
                  <h2 className="act-section__label">What I Learned</h2>
                  <p className="act-section__text">{project.details.learnings}</p>
                </section>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="act-lightbox" onClick={() => setSelectedImage(null)}>
          <button 
            className="act-lightbox__close"
            aria-label="Close gallery image"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
          <img 
            src={selectedImage.url} 
            alt={selectedImage.caption || 'Project image'}
            className="act-lightbox__img"
            onClick={(e) => e.stopPropagation()}
          />
          {selectedImage.caption && (
            <p className="lightbox-caption">{selectedImage.caption}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
