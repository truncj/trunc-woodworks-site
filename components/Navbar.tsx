import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavRoute } from '../types';
import { BRAND_LOGO } from '../constants';

const NAV_ITEMS = [
  { name: 'Work', path: NavRoute.PORTFOLIO },
  { name: 'Price list', path: NavRoute.CATALOG },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => setIsOpen(false), [pathname]);

  // Escape or a tap outside the header closes the menu
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.site-header')) setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link to={NavRoute.HOME} className="brand" aria-label="Trunc Woodworks, home">
          <img src={BRAND_LOGO.src} alt="" />
          <span className="brand-name">
            Trunc Woodworks
          </span>
        </Link>

        <button
          className="menu-btn"
          aria-expanded={isOpen}
          aria-controls="site-nav"
          onClick={() => setIsOpen((o) => !o)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>

        <nav id="site-nav" className={`nav${isOpen ? ' open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={pathname === item.path ? 'page' : undefined}
            >
              {item.name}
            </Link>
          ))}
          <Link
            to={NavRoute.CONTACT}
            className="nav-cta"
            aria-current={pathname === NavRoute.CONTACT ? 'page' : undefined}
          >
            Start a project
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
