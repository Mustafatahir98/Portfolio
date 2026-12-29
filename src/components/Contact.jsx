import React, { useState } from 'react';
import { FiMail, FiPhone, FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi';
import { email } from './Hero';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setStatus('Email address copied.');
    } catch {
      setStatus('Select the email address to copy it manually.');
    }
  }

  function compose(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get('name').trim();
    const message = data.get('message').trim();
    if (!name || !message) {
      setStatus('Please enter your name and project details.');
      return;
    }
    const subject = data.get('service') + ' inquiry from ' + name;
    const body = [message, name, data.get('email')].join('\n\n');
    setStatus('Send the draft in your email app. If it did not open, copy my email address to contact me directly.');
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  return (
    <section className="shell contact-grid" id="contact">
      <div>
        <p className="profile-label">Contact</p>
        <h2>What are you<br /><span>building?</span></h2>
        <p className="summary">Tell me about your project, the problem you want to solve and when you’d like to launch.</p>
        <div className="contact-line">
          <a href={'mailto:' + email}><FiMail />{email}</a>
          <button onClick={copyEmail} aria-label="Copy email address">{copied ? <FiCheck /> : <FiCopy />}</button>
        </div>
        <a className="phone-link" href="tel:+923146672465"><FiPhone />+92 314 6672465</a>
      </div>
      <form onSubmit={compose} onChange={() => setStatus('')}>
        <div className="fields">
          <label>Your name<input name="name" required autoComplete="name" placeholder="Alex Morgan" maxLength={80} /></label>
          <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="alex@company.com" /></label>
        </div>
        <label>Project type
          <select name="service">
            {['Website', 'Web application', 'Online store', 'API integration', 'Other'].map(type => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label>Project details<textarea name="message" required rows="4" placeholder="What do you have in mind?" maxLength={1200} /></label>
        <button className="cta">Open email draft <FiArrowUpRight /></button>
        <p role="status">{status || 'Review and send your message in your email app.'}</p>
      </form>
    </section>
  );
}
