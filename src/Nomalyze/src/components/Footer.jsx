import LogoB from "../assets/logoImageB.png"
import LogoG from "../assets/logoImageG.png"
import style from "../styles/Footer.module.css"

export default function Footer({beigeBG})
{
    return(
        <div id={style.footer}>
            <hr></hr>
            <div className={`${style.logo} ${beigeBG ? style.green : style.beige}`}>
                <img src={beigeBG ? LogoB : LogoG} alt="Nomalyze logo"></img>
            </div>

            <div id={style.footerContent}>
                <div id={style.links}>
                    <p>About</p>
                    <a href="https://github.com/CMPT-276-SUMMER-2025/final-project-06-valley">GitHub</a>
                    <button>APIs</button>
                    <button>Contact</button>
                </div>

                <div id={style.copyright}>
                    <p>© 2025 Nomalyze</p>
                </div>

                <div id={style.class}>
                    <p>CMPT 276 D200 - Summer 2025</p>
                </div>
            </div>

        </div>
    )
}