import { Plane } from 'lucide-react';
import nalinImg from '../asset/nalin.png';

const Hero = ({ name, title, bio }) => {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="animate-up">
            <p className="hero-label">Portfolio / 2026</p>
          </div>

          <h1 className="hero-title animate-up delay-1">
            {name}
          </h1>

          <div className="hero-line animate-line delay-2" />

          <p className="hero-bio animate-up delay-3">
            {bio}
          </p>

          {title && (
            <div className="hero-tag animate-up delay-4">
              <span>{title}</span>
            </div>
          )}
        </div>

        <div className="hero-image animate-up delay-2">
          <img src={nalinImg} alt={name} />
          <div className="hero-flight" role="img" aria-label="Flight route between Incheon (ICN) and Bangkok (BKK)">
            <svg viewBox="0 0 216 54" aria-hidden="true">
              <path d="M18 43 Q108 -22 198 43" />
              <circle cx="18" cy="43" r="2.5" />
              <circle cx="198" cy="43" r="2.5" />
            </svg>
            <span className="hero-flight-plane" aria-hidden="true"><Plane size={20} /></span>
            <div className="hero-flight-labels" aria-hidden="true"><span>ICN</span><span>BKK</span></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
