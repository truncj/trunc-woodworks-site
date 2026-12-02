import React from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, BRAND_LOGO, CONTACT_EMAIL } from '../constants';
import { NavRoute } from '../types';

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <img src={BRAND_LOGO.src} alt={BRAND_LOGO.alt} />
            <div>
              <p>Trunc Woodworks</p>
              <p>Built by hand in Mahwah, New Jersey.</p>
            </div>
          </div>

          <div>
            <span className="tag">Around here</span>
            <ul>
              <li><Link to={NavRoute.PORTFOLIO}>Work</Link></li>
              <li><Link to={NavRoute.CATALOG}>Price list</Link></li>
              <li><Link to={NavRoute.CONTACT}>Start a project</Link></li>
            </ul>
          </div>

          <div>
            <span className="tag">Elsewhere</span>
            <ul>
              <li><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noreferrer">TikTok</a></li>
              <li><a href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer">YouTube</a></li>
              <li><a href={SOCIAL_LINKS.email}>{CONTACT_EMAIL}</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-base">
          <span>© {new Date().getFullYear()} Trunc Woodworks</span>
          <span>Measure ten times, cut once.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
