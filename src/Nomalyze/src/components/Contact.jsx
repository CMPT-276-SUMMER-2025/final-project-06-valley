import emailjs from "emailjs-com";
import { useState } from "react";
import style from "../styles/Contact.module.css";

export default function Contact()
{
    const [sendStatus, gotSent] = useState("empty");
    function send(event)
    {
        event.preventDefault();

        gotSent("sending");

        emailjs.sendForm("gmail", "template_u0l0kf9", event.target, "f82pcphU1Y7uJ1Bs0").then(() => 
        {
            gotSent("sent");
        });
    }

    return(
        <>
            {sendStatus=="empty" && (
                <form onSubmit={send} id={style.contactForm}>
                    <div id={style.contactFields}>
                        <div id={style.email}>
                            <label for="email" className={style.contLabel}>Please enter an email for followup:</label>
                            <input type="email" name="email" required placeholder="Enter your email here..." />
                        </div>

                        <div id={style.message}>
                            <label for="message" className={style.contLabel}>Please enter your message:</label>
                            <textarea name="message" required placeholder="Type a message here..." />
                        </div>
                    </div>
                    <button type="submit">Send</button>
                </form>)
            }

            {sendStatus=="sending" &&
            (
                <h4 className={style.status}>Sending...</h4>
            )}

            {sendStatus=="sent" &&
            (
                <>
                    <h4 className={style.status}>Success!</h4>
                    <button onClick={() => 
                    {
                        gotSent("empty");
                    }} className={style.anotherMsg}>Send another message?</button>
                </>
            )}
        </>
    );
}