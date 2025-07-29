import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { FaMoon, FaSun } from 'react-icons/fa';

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <Navbar expand="lg" className={`py-3 ${darkMode ? 'bg-dark' : 'bg-light'}`} data-bs-theme={darkMode ? 'dark' : 'light'}>
      <Container>
        <Navbar.Brand as={Link} to="/" className={darkMode ? 'text-light' : 'text-dark'}>
          <span style={{ fontWeight: 600 }}>Weather</span><span style={{ color: '#6c63ff' }}>App</span>
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/" className="me-3">Home</Nav.Link>
            <Nav.Link onClick={toggleDarkMode} style={{ cursor: 'pointer' }}>
              {darkMode ? <FaSun size={20} /> : <FaMoon size={18} />}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
