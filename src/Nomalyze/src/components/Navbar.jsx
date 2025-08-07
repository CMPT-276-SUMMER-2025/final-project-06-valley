import React, { useState } from 'react';
import styles from '../styles/Navbar.module.css';
import logoGreen from '../assets/Navbar/logoGreen.png';
import { Link } from 'react-router-dom';
import { Button } from './Button';

/**
 * Navbar Component - Main navigation bar for the Nomalyze app
 * Features: logo, navigation links, meal plans button
 * Responsive design with mobile menu toggle capability
 */
const Navbar = () => {
  // Mobile menu toggle state (expandable for responsive design)
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle mobile menu visibility
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Logo section - links to home page */}
        <div className={styles.navLogo}>
          <Link to="/" className={styles.logoLink}>
            <img src={logoGreen} alt="Nomalyze Logo" className={styles.logoImg} />
          </Link>
        </div>

        {/* Main navigation menu */}
        <div className={styles.navMenu}>
          <Link to="/about" className={`${styles.navLink} ${styles.aboutLink}`}>ABOUT US</Link>
          {/* Meal Plans button - uses custom Button component with green styling */}
          <Link to="/meal-plan-landing" style={{ textDecoration: 'none' }}>
            <Button text="MEAL PLANS" bvariant="green" tvariant="textStyle1" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
