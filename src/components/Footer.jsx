import React from 'react';

const Footer = () => {
  return (
    <footer className="py-6 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-white/40 text-sm">
          &copy; {new Date().getFullYear()} NIKHIL JOGESH. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;