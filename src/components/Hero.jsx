import React from 'react';
import { FiArrowDownRight, FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiReact, SiNodedotjs, SiAmazonaws } from 'react-icons/si';
import portrait from '../assets/mustafa-tahir.jpg';

export const email = 'mustafatahir14.mt@gmail.com';

export function Socials() {
  return (
    <div className="socials">
      <a aria-label="GitHub" href="https://github.com/Mustafatahir98" target="_blank" rel="noopener noreferrer"><FiGithub /></a>
      <a aria-label="LinkedIn" href="https://www.linkedin.com/in/mustafa-tahir-952094229/" target="_blank" rel="noopener noreferrer"><FiLinkedin /></a>
      <a aria-label="Email" href={'mailto:' + email}><FiMail /></a>
    </div>
  );
}

export default function Hero() {
  function light(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot', (event.clientX - box.left) + 'px ' + (event.clientY - box.top) + 'px');
  }

  return (
    <section id="home" onPointerMove={light}>
      <div className="shell intro-grid">
        <div className="intro-copy">
          <p className="role"><span aria-hidden="true">&gt;_</span> Full-stack developer</p>
          <h1>Mustafa <br /><span>Tahir</span>.</h1>
          <p className="summary">I build fast websites, interactive tools and custom integrations with React, Next.js and WordPress.</p>
          <div className="intro-actions">
            <a className="cta" href="#work">View projects <FiArrowDownRight /></a>
            <a href="#contact">Let's talk <FiArrowUpRight /></a>
          </div>
          <div className="hero-links">
            <Socials />
            <a href="https://drive.google.com/file/d/1Z9ZVdLzwomfbAT2T_RdstW1lmjP0LluF/view" target="_blank" rel="noopener noreferrer">View resume <FiArrowUpRight /></a>
          </div>
        </div>
        <div className="portrait">
          <div className="orbit" aria-hidden="true" />
          <div className="portrait-mask"><img src={portrait} alt="Mustafa Tahir" /></div>
          <div className="orbit-tech" aria-hidden="true"><SiReact /><SiNodedotjs /><SiAmazonaws /></div>
        </div>
      </div>
    </section>
  );
}
