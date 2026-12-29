import React from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { Brand, links } from './Navbar';
import { Socials } from './Hero';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-row">
          <Brand />
          <nav aria-label="Footer">
            {links.slice(1).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
          </nav>
          <Socials />
        </div>
        <div className="footer-row">
          <small>© {new Date().getFullYear()} Mustafa Tahir</small>
          <a href="#home">Back to top <FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
