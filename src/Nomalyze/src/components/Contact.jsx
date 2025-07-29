import emailjs from "emailjs-com"
import {useState} from "react"
import style from "../styles/Contact.module.css"

export default function Contact()
{
    const [sendStatus, gotSent] = useState("empty");
    function send(event)
    {
        event.preventDefault()

        gotSent("sending")

        emailjs.sendForm('gmail', 'template_u0l0kf9', event.target, 'f82pcphU1Y7uJ1Bs0').then(() => {
            gotSent("sent")
        })
    }

    return(
        <>
            {sendStatus=="empty" && (
                <form onSubmit={send} id="contactForm">
                <label for="email" className="contLabel">Please enter an email if further contact is needed:</label>
                <input type="email" name="email" required placeholder="Please enter your email here..."></input>
                <label for="message" className="contLabel">Please enter your message:</label>
                <textarea name="message" required placeholder="Please type a message here..."></textarea>
                <button type="submit">Send</button>
            </form>)
            }

            {sendStatus=="sending" &&
            (
                <h4>Sending...</h4>
            )}

            {sendStatus=="sent" &&
            (
                <>
                    <h4>Success!</h4>
                    <button onClick={() => {gotSent("empty")}}>Send another message?</button>
                </>
            )}
        </>
    )
}