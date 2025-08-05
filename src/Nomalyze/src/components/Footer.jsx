import LogoB from "../assets/logoImageB.png";
import LogoG from "../assets/logoImageG.png";
import style from "../styles/Footer.module.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import React from "react";
import Contact from "./Contact.jsx";
import exit from "../assets/Footer/exit.png";
import arrow from "../assets/Button/WhiteArrow.png";


export default function Footer({ beigeBG })
{
    const [contact, setContact] = useState(false);
    const [APIs, showAPIs] = useState(false);
    
    return(
        <div className={`${style.footer} ${beigeBG ? style.beige : style.green}`}>
            
            <hr />
            
            <div id={style.logo}>
                <img src={beigeBG ? LogoG : LogoB} alt="Nomalyze logo" />
            </div>

            <div id={style.footerContent}>
                <div id={style.links}>
                    <Link to="/about" className="aboutLink">About</Link>
                    <a href="https://github.com/CMPT-276-SUMMER-2025/final-project-06-valley">GitHub</a>
                    <button onClick={() => 
                    {
                        showAPIs(true);
                    }}>APIs</button>
                    <button onClick={() => 
                    {
                        setContact(true);
                    }}>Contact</button>
                </div>

                <div id={style.copyright}>
                    <p>© 2025 Nomalyze</p>
                </div>

                <div id={style.class}>
                    <p>CMPT 276 D200 - Summer 2025</p>
                </div>
                

            </div>

            {APIs && (
                <div class={style.dim}>
                    <div className={style.popupBox}>
                        <button onClick={() => 
                        {
                            showAPIs(false);
                        }}><img src={exit} alt="exit button" /></button>
                        <a className={style.APIdocs} href="https://openfoodfacts.github.io/openfoodfacts-server/api/">OpenFoodFacts <img src={arrow} alt="arrow" /></a>
                        <a className={style.APIdocs} href="https://cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/2-0-flash">Gemini 2.0 Flash <img src={arrow} alt="arrow" /></a>
                        <a className={style.APIdocs} href="https://www.emailjs.com/docs/tutorial/overview/">EmailJS <img src={arrow} alt="arrow" /></a>
                    </div>

                </div>
            )}

            {contact && (
                <div className={style.dim}>
                    <div className={style.popupBox}>
                        <button onClick={() => 
                        {
                            setContact(false);
                        }}><img src={exit} alt="exit button" /></button>
                        <Contact />
                    </div>
                </div>
            )}
        </div>
    );
}