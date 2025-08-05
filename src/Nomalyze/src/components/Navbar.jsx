import React, { useState } from "react";
import styles from "../styles/Navbar.module.css";
import logoGreen from "../assets/Navbar/logoGreen.png";
import { Link } from "react-router-dom";
import { Button } from "./Button";

const Navbar = () => 
{
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => 
    {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.navContainer}>
                <div className={styles.navLogo}>
                    <Link to="/" className={styles.logoLink}>
                        <img src={logoGreen} alt="Nomalyze Logo" className={styles.logoImg} />
                    </Link>
                </div>

                <div className={styles.navMenu}>
                    <Link to="/about" className={`${styles.navLink} ${styles.aboutLink}`}>ABOUT US</Link>
                    <Link to="/meal-plan-landing" style={{ textDecoration: "none" }}>
                        <Button text="MEAL PLANS" bvariant="green" tvariant="textStyle1" />
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
