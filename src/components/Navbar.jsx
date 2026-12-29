import React, { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import logo from '../assets/favicon.png';

export const links = [['home', 'Home'], ['about', 'About'], ['skills', 'Tech stack'], ['work', 'Projects'], ['contact', 'Contact']];

export function Brand() {
  return <a className="brand" href="#home"><img src={logo} alt="" />Mustafa Tahir</a>;
}

export default function Navbar() {
  const panel = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 800px)');
    const close = () => panel.current.close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  return (
    <header className="topbar">
      <div className="shell nav-row">
        <Brand />
        <nav aria-label="Main" className="desktop-links">
          {links.slice(1).map(([id, label]) => (
            <a key={id} href={'#' + id}>{label}{id === 'contact' && <FiArrowUpRight />}</a>
          ))}
        </nav>
        <button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu"
          onClick={() => { panel.current.showModal(); setOpen(true); }}>
          Menu <FiMenu />
        </button>
      </div>
      <dialog ref={panel} id="mobile-menu" aria-label="Navigation" onClose={() => setOpen(false)}
        onClick={event => { if (event.target === panel.current) panel.current.close(); }}>
        <nav aria-label="Mobile">
          <div className="nav-row">
            <span>Menu</span>
            <button className="menu-toggle" aria-label="Close menu" onClick={() => panel.current.close()}><FiX /></button>
          </div>
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} onClick={() => panel.current.close()}>{label}<FiArrowUpRight /></a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
