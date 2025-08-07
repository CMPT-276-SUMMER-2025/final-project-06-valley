import LogoB from "../assets/logoImageB.png"
import LogoG from "../assets/logoImageG.png"
import style from "../styles/Footer.module.css"
import {Link} from "react-router-dom"
import {useState} from "react"
import React from "react"
import Contact from "./Contact.jsx"
import exit from "../assets/Footer/exit.png"
import arrow from "../assets/Button/WhiteArrow.png"

/**
 * Footer Component
 * 
 * A comprehensive footer component with navigation links, contact form, and API documentation.
 * Supports dynamic theming (beige/green backgrounds) and modal popups for contact and API info.
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.beigeBG - Determines the background color theme (beige vs green)
 * 
 * @returns {JSX.Element} The Footer component with links, modals, and styling
 */
export default function Footer({beigeBG})
{
    // State to control contact modal visibility
    const [contact, setContact] = useState(false)
    
    // State to control API documentation modal visibility
    const [APIs, showAPIs] = useState(false)
    
    return(
        <div className={`${style.footer} ${beigeBG ? style.beige : style.green}`}>
            
            {/* Horizontal separator line */}
            <hr></hr>
            
            {/* Logo section with conditional logo based on background theme */}
            <div id={style.logo}>
                {/* Use green logo on beige background, black logo on green background */}
                <img src={beigeBG ? LogoG : LogoB} alt="Nomalyze logo"></img>
            </div>

            {/* Main footer content */}
            <div id={style.footerContent}>
                {/* Navigation links section */}
                <div id={style.links}>
                    {/* Router link to About page */}
                    <Link to="/about" className="aboutLink">About</Link>
                    
                    {/* External link to GitHub repository */}
                    <a href="https://github.com/CMPT-276-SUMMER-2025/final-project-06-valley">GitHub</a>
                    
                    {/* Button to show API documentation modal */}
                    <button onClick={() => {showAPIs(true)}}>APIs</button>
                    
                    {/* Button to show contact form modal */}
                    <button onClick={() => {setContact(true)}}>Contact</button>
                </div>

                {/* Copyright information */}
                <div id={style.copyright}>
                    <p>© 2025 Nomalyze</p>
                </div>

                {/* Course information */}
                <div id={style.class}>
                    <p>CMPT 276 D200 - Summer 2025</p>
                </div>
            </div>

            {/* API Documentation Modal */}
            {APIs && (
                <div class={style.dim}>
                    <div className={style.popupBox}>
                        {/* Close button for API modal */}
                        <button onClick={() => {showAPIs(false)}}>
                            <img src={exit} alt="exit button"></img>
                        </button>
                        
                        {/* API documentation links with external arrows */}
                        <a className={style.APIdocs} href="https://openfoodfacts.github.io/openfoodfacts-server/api/">
                            OpenFoodFacts <img src={arrow} alt="arrow"></img>
                        </a>
                        
                        <a className={style.APIdocs} href="https://cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/2-0-flash">
                            Gemini 2.0 Flash <img src={arrow} alt="arrow"></img>
                        </a>
                        
                        <a className={style.APIdocs} href="https://www.emailjs.com/docs/tutorial/overview/">
                            EmailJS <img src={arrow} alt="arrow"></img>
                        </a>
                    </div>
                </div>
            )}

            {/* Contact Form Modal */}
            {contact && (
                <div className={style.dim}>
                    <div className={style.popupBox}>
                        {/* Close button for contact modal */}
                        <button onClick={() => {setContact(false)}}>
                            <img src={exit} alt="exit button"></img>
                        </button>
                        
                        {/* Contact form component */}
                        <Contact></Contact>
                    </div>
                </div>
            )}
        </div>
    )
}