import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBehance } from '@fortawesome/free-brands-svg-icons';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer className="sheet-wrapper footer-wrapper">
      <div className="arch-colophon">
        <div className="colophon-links">
          <a href="https://github.com/chethancr13" target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon fontSize="small" />
          </a>
          <a href="https://www.linkedin.com/in/chethancr13/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon fontSize="small" />
          </a>
          <a href="https://www.behance.net/chethanr4" target="_blank" rel="noreferrer" aria-label="Behance">
            <FontAwesomeIcon icon={faBehance} />
          </a>
        </div>

        <p className="colophon-credit">
          A portfolio designed &amp; built by{' '}
          <a href="https://github.com/chethancr13" target="_blank" rel="noreferrer">
            Chethan R
          </a>
        </p>

        <span className="colophon-stamp">EDITION 2026 · MONOGRAPH</span>
      </div>
    </footer>
  );
}

export default Footer;
