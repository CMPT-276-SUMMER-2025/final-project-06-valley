import LogoB from "../assets/logoImageB.png"
import LogoG from "../assets/logoImageG.png"
import style from "../styles/Footer.module.css"

export default function Footer({beigeBG})
{
    return(
        <>
            <hr></hr>
            <div id={style.logo}>
                <img src={beigeBG ? LogoB : LogoG} alt="Nomalyze logo"></img>
            </div>

            <div id={style.links}>
                <p>About</p>
                <a ></a>
            </div>

        </>
    )
}