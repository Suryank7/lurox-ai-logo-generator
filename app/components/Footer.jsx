import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
      <div className="container mx-auto px-14">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright Text */}
          <p className="text-sm" style={{ color: '#858585' }}>
            Designed & Developed by Suryank
          </p>
          
          {/* Links */}
          <div className="flex items-center gap-6">
            <Link 
              href="https://github.com/Suryank7" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm transition-all"
              style={{ color: '#0a0a0a' }}
            >
              GitHub
            </Link>
            <Link 
              href="https://srynkdev.netlify.app/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm transition-all"
              style={{ color: '#0a0a0a' }}
            >
              Portfolio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
