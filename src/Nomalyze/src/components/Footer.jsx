import LogoB from "../assets/logoImageB.png"
import LogoG from "../assets/logoImageG.png"
import style from "../styles/Footer.module.css"
import {Link} from "react-router-dom"
import {useState} from "react"
import Contact from "./Contact.jsx"
import exit from "../assets/exit.png"


export default function Footer({beigeBG})
{
    const [contact, setContact] = useState(false)
    
    return(
        <div className={`${style.footer} ${beigeBG ? style.green : style.beige}`}>
            <hr></hr>
            <div id={style.logo}>
                <img src={beigeBG ? LogoB : LogoG} alt="Nomalyze logo"></img>
            </div>

            <div id={style.footerContent}>
                <div id={style.links}>
                    <p>About</p>
                    <a href="https://github.com/CMPT-276-SUMMER-2025/final-project-06-valley">GitHub</a>
                    <button>APIs</button>
                    <button onClick={() => {setContact(true)}}>Contact</button>
                </div>

                <div id={style.copyright}>
                    <p>© 2025 Nomalyze</p>
                </div>

                <div id={style.class}>
                    <p>CMPT 276 D200 - Summer 2025</p>
                </div>

                

            </div>

            {contact && (
                <div id={style.contactDim}>
                    <div id={style.contactBox}>
                        <button onClick={() => {setContact(false)}}><img src={exit} alt="exit button"></img></button>
                        <Contact></Contact>
                    </div>
                </div>
            )}
        </div>
    )
}