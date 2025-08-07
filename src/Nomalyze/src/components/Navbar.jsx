import React, { useState } from 'react';
import styles from '../styles/Navbar.module.css';
import logoGreen from '../assets/Navbar/logoGreen.png';
import { Link } from 'react-router-dom';
import { Button } from './Button';

/**
 * Navbar Component
 * 
 * A responsive navigation bar component for the application.
 * Features logo branding, navigation links, and mobile menu functionality.
 * Provides consistent navigation across all pages with React Router integration.
 * 
 * @returns {JSX.Element} The navigation bar with logo, links, and menu toggle
 */
const Navbar = () => {
  // State to control mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /**
   * Toggles the mobile menu open/closed state
   * Used for responsive navigation on smaller screens
   */
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Logo section with home link */}
        <div className={styles.navLogo}>
          <Link to="/" className={styles.logoLink}>
            <img src={logoGreen} alt="Nomalyze Logo" className={styles.logoImg} />
          </Link>
        </div>

        {/* Navigation menu with links and buttons */}
        <div className={styles.navMenu}>
          {/* About Us navigation link */}
          <Link to="/about" className={`${styles.navLink} ${styles.aboutLink}`}>
            ABOUT US
          </Link>
          
          {/* Meal Plans navigation button */}
          <Link to="/meal-plan-landing" style={{ textDecoration: 'none' }}>
            <Button text="MEAL PLANS" bvariant="green" tvariant="textStyle1" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;