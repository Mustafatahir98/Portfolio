import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/favicon.png';

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-gray-900 via-black to-gray-900 backdrop-blur-xl">
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-400/20 to-red-600/20 opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Branding */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <a 
              href="/" 
              className="group flex items-center space-x-3 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity" />
                <img 
                  src={logo} 
                  alt="Logo" 
                  className="relative z-10 w-full h-full object-contain p-1.5" 
                />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 bg-clip-text text-transparent">
                Mustafa Tahir
              </span>
            </a>
            <p className="text-sm text-gray-400 text-center md:text-left">
              Crafting digital excellence through innovative solutions
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="text-lg font-semibold text-white mb-2">Get in Touch</h3>
            <a 
              href="mailto:mustafatahir14.@gmail.com" 
              className="text-gray-300 hover:text-orange-400 transition-colors relative group"
            >
              <span className="relative z-10">mustafatahir14.@gmail.com</span>
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-orange-400/0 via-orange-400/50 to-orange-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a 
              href="tel:+923146672465" 
              className="text-gray-300 hover:text-orange-400 transition-colors relative group"
            >
              <span className="relative z-10">+92 314 6672465</span>
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-orange-400/0 via-orange-400/50 to-orange-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <h3 className="text-lg font-semibold text-white mb-2">Connect With Me</h3>
            <div className="flex space-x-6">
              {[
                { name: 'GitHub', href: 'https://github.com/Mustafatahir98', Icon: FaGithub },
                { name: 'LinkedIn', href: 'https://www.linkedin.com/in/mustafa-tahir-952094229/', Icon: FaLinkedin },
                { name: 'Email', href: 'mailto:mustafatahir14.mt@gmail.com', Icon: FaEnvelope }
              ].map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 backdrop-blur-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl border border-white/10 hover:border-orange-400/30 text-gray-300 hover:text-orange-400"
                >
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Mustafa Tahir. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
