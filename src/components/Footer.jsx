import React from 'react';

const Footer = () => {
  return (
    <footer className="footer fixed bottom-0 sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved. Designed
          by Rakib Miah
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
