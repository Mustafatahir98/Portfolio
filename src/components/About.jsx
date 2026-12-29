import React from 'react';
import { FiArrowDownRight, FiCloud, FiLayout, FiGitMerge } from 'react-icons/fi';
import workspace from '../assets/workspace.webp';
import './Profile.css';

const specialties = [
  {
    Icon: FiLayout,
    title: 'Websites & interactive tools',
    text: 'For Stratskye, I built a Next.js site with calculators that help teams estimate SaaS and SEO returns.'
  },
  {
    Icon: FiGitMerge,
    title: 'APIs & automation',
    text: 'I connected Contact Form 7 to Salesmessage so a WordPress form submission can trigger an SMS follow-up.'
  },
  {
    Icon: FiCloud,
    title: 'Cloud deployment',
    text: 'I deploy web apps with AWS Amplify and Vercel, manage Linux servers and use Docker for consistent environments.'
  }
];

export default function About() {
  return (
    <section id="about" className="profile-section" aria-labelledby="about-heading">
      <img className="profile-photo" src={workspace} loading="lazy" alt="Laptop on a wooden table overlooking a courtyard" />
      <div>
        <h2 id="about-heading" className="profile-label">About me</h2>
        <p className="profile-title">Full-stack developer<span>.</span></p>
        <p className="profile-intro">
          I&rsquo;m Mustafa Tahir. Over the past four years, I&rsquo;ve built websites, online stores and custom tools for teams in real estate, finance and technology.
        </p>
        {specialties.map(({ Icon, title, text }) => (
          <div key={title} className="profile-specialty">
            <Icon aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
        <a href="#work" className="profile-link">Explore my projects <FiArrowDownRight aria-hidden="true" /></a>
      </div>
    </section>
  );
}
