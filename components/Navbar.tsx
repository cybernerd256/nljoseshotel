import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolling, setScrolling] = useState(false);
  const location = useLocation();

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setScrolling(true);
    } else {
      setScrolling(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={`navbar ${scrolling ? 'scrolled' : ''}`}
      style={{ background: scrolling ? 'rgba(255, 255, 255, 0.8)' : 'transparent' }}
    >
      <ul>
        {['home', 'about', 'services', 'contact'].map((page) => (
          <li key={page}>
            <Link
              to={`/${page}`}
              className={location.pathname === `/${page}` ? 'active' : ''}
              style={{
                background: 'linear-gradient(45deg, #6a11cb 0%, #2575fc 100%)',
                color: 'white',
                borderRadius: '5px',
                padding: '10px 20px',
              }}
            >
              {page.charAt(0).toUpperCase() + page.slice(1)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
