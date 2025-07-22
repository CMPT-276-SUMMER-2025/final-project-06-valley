import React, { useState } from 'react';
import styles from '../styles/Navbar.module.css';
import logoGreen from '../assets/Navbar/logoGreen.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Logo/Brand */}
        <div className={styles.navLogo}>
          <a href="/" className={styles.logoLink}>
            <img src={logoGreen} alt="Nomalyze Logo" className={styles.logoImg} />
          </a>
        </div>

        <div className={styles.navMenu}>
          <a href="/" className={styles.navLink}>
            Home
          </a>
          <a href="/meal-plans" className={styles.navLink}>
            Meal Plans
          </a>
          <a href="/create" className={styles.navLink}>
            Create
          </a>
          <a href="/about" className={styles.navLink}>
            About
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
