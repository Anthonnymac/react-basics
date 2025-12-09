import React from "react";

export const Footer = ({ copyright, ownerright }) => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h3>Explore</h3>
          <ul>
            <li>Blog</li>
            <li>News</li>
            <li>Timeline</li>
            <li>Weekly News</li>
            <li>Join Us</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Press</li>
            <li>Community</li>
            <li>Support</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {copyright}</p>
        <p>{ownerright}</p>
      </div>
    </footer>
  );
};
