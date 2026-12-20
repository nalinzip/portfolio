import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { personalInfo } from '../data/content';
import signature from '../asset/nalin.png';

const ContactPage = () => {
  const { name, title, email, github, linkedin } = personalInfo;
  const [copyStatus, setCopyStatus] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Could not copy. Select the email address to copy it.');
    }
  };

  return (
    <main className="contact-page" aria-labelledby="contact-page-title">
      <article className="contact-card">
        <header className="contact-card-header">
          <div>
            <h1 id="contact-page-title">{name}</h1>
            <p>{title}</p>
          </div>
          <img src={signature} alt="" />
        </header>
        <div className="contact-card-email">
          <a href={`mailto:${email}`}>
            <Mail size={17} aria-hidden="true" />
            <span>{email}</span>
          </a>
          <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
            {copyStatus === 'Email copied' ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <p className="contact-card-status" role="status">{copyStatus}</p>
        <div className="contact-card-socials">
          {[['GitHub', github], ['LinkedIn', linkedin]].map(([label, url]) => (
            <a key={label} href={`https://${url}`} target="_blank" rel="noopener noreferrer">
              {label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </article>
    </main>
  );
};

export default ContactPage;
