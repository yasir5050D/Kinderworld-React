import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import logoImg from '../../assets/images/Logo/LOGO.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg container py-3 position-relative bg-white" style={{ zIndex: 1050 }}>
        <div className="container-fluid">
          {/* Site Logo */}
          <Link className="navbar-brand p-0" to="/" onClick={closeMenu}>
            <figure className="mb-0">
              <img src={logoImg} alt="Kinderworld School" style={{ height: '75px', width: 'auto' }} />
            </figure>
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler d-lg-none border-0"
            onClick={toggleMenu}
            type="button"
            aria-label="Toggle navigation"
          >
            <i className="fa-solid fa-bars fs-1" style={{ color: '#2D245B' }}></i>
          </button>

          {/* Desktop Menu */}
          <div className="collapse navbar-collapse justify-content-end d-none d-lg-flex" id="navbarSupportedContent">
            <ul className="navbar-nav align-items-center gap-lg-3 gap-md-2 gap-sm-2 gap-2 mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} to="/" onClick={closeMenu}>Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/programs' ? 'active' : ''}`} to="/programs" onClick={closeMenu}>Programs</Link>
              </li>
              {/* <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/classes' ? 'active' : ''}`} to="/classes" onClick={closeMenu}>Classes</Link>
              </li> */}
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/gallery' ? 'active' : ''}`} to="/gallery" onClick={closeMenu}>Moments</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/activities' ? 'active' : ''}`} to="/activities" onClick={closeMenu}>Activities</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/teachers' ? 'active' : ''}`} to="/teachers" onClick={closeMenu}>Team</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`} to="/about" onClick={closeMenu}>About</Link>
              </li>
              <li className="nav-item ms-lg-3">
                <Link to="/contact" className="hover1" onClick={closeMenu}>Get Started</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Mobile Off-Canvas Sidebar */}
      <div
        className={`position-fixed top-0 start-0 h-100 bg-white shadow-lg transition-transform d-lg-none`}
        style={{
          width: '280px',
          zIndex: 1055,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease-in-out'
        }}
      >
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          {/* Mobile Logo */}
          <Link to="/" onClick={closeMenu}>
            <img src={logoImg} alt="Kinderworld" style={{ height: '50px', width: 'auto' }} />
          </Link>

          {/* Close Button - Red square styles from screenshot */}
          <button
            type="button"
            onClick={closeMenu}
            className="btn btn-danger p-0 d-flex justify-content-center align-items-center"
            style={{ width: '35px', height: '35px', borderRadius: '8px', backgroundColor: '#F05945', border: 'none' }}
          >
            <i className="fa-solid fa-xmark text-white fs-5"></i>
          </button>
        </div>

        <div className="p-4" style={{ overflowY: 'auto', height: 'calc(100% - 80px)' }}>
          <ul className="list-unstyled d-flex flex-column gap-3">
            <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/' ? 'text-danger' : 'text-dark'}`} to="/" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>Home</Link>
            </li>
            {/* <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/classes' ? 'text-danger' : 'text-dark'}`} to="/classes" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>Classes</Link>
            </li> */}
            <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/programs' ? 'text-danger' : 'text-dark'}`} to="/programs" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>Programs</Link>
            </li>
            <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/about' ? 'text-danger' : 'text-dark'}`} to="/about" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>About</Link>
            </li>
            <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/teachers' ? 'text-danger' : 'text-dark'}`} to="/teachers" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>Team</Link>
            </li>
            <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/activities' ? 'text-danger' : 'text-dark'}`} to="/activities" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>Activities</Link>
            </li>
            <li>
              <Link className={`text-decoration-none fw-bold ${location.pathname === '/gallery' ? 'text-danger' : 'text-dark'}`} to="/gallery" onClick={closeMenu} style={{ fontSize: '1.1rem' }}>Moments</Link>
            </li>
            <li className="mt-2">
              <Link to="/contact" className="hover1 w-100 text-center d-block" onClick={closeMenu}>Get Started</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Backdrop Overlay */}
      {
        isOpen && (
          <div
            className="d-lg-none position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
            style={{ zIndex: 1050 }}
            onClick={closeMenu}
          ></div>
        )
      }
    </header >
  );
};

export default Header;
