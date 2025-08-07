import emailjs from "emailjs-com"
import {useState} from "react"
import style from "../styles/Contact.module.css"

/**
 * Contact Component
 * 
 * A contact form component that handles email submission using EmailJS service.
 * Manages form states: empty (initial), sending (loading), and sent (success).
 * Provides user feedback and allows multiple message submissions.
 * 
 * @returns {JSX.Element} The Contact form component with dynamic state rendering
 */
export default function Contact()
{
    /**
     * State to track form submission status
     * Possible values: "empty" (initial), "sending" (submitting), "sent" (completed)
     */
    const [sendStatus, gotSent] = useState("empty");
    
    /**
     * Handles form submission and email sending via EmailJS
     * Prevents default form submission, updates status, and sends email
     * 
     * @param {Event} event - Form submission event
     */
    function send(event)
    {
        // Prevent default form submission behavior
        event.preventDefault()

        // Update status to show loading state
        gotSent("sending")

        // Send email using EmailJS with form data
        // Parameters: service_id, template_id, form_element, user_id
        emailjs.sendForm('gmail', 'template_u0l0kf9', event.target, 'f82pcphU1Y7uJ1Bs0').then(() => {
            // Update status to success on successful submission
            gotSent("sent")
        })
    }

    return(
        <>
            {/* Render initial contact form when status is "empty" */}
            {sendStatus=="empty" && (
                <form onSubmit={send} id={style.contactForm}>
                    <div id={style.contactFields}>
                        {/* Email input field */}
                        <div id={style.email}>
                            <label for="email" className={style.contLabel}>Please enter an email for followup:</label>
                            <input 
                                type="email" 
                                name="email" 
                                required 
                                placeholder="Enter your email here..."
                            />
                        </div>

                        {/* Message textarea field */}
                        <div id={style.message}>
                            <label for="message" className={style.contLabel}>Please enter your message:</label>
                            <textarea 
                                name="message" 
                                required 
                                placeholder="Type a message here..."
                            />
                        </div>
                    </div>
                    
                    {/* Submit button */}
                    <button type="submit">Send</button>
                </form>)
            }

            {/* Render loading state while email is being sent */}
            {sendStatus=="sending" &&
            (
                <h4 className={style.status}>Sending...</h4>
            )}

            {/* Render success state after email is sent */}
            {sendStatus=="sent" &&
            (
                <>
                    <h4 className={style.status}>Success!</h4>
                    {/* Button to reset form and allow sending another message */}
                    <button 
                        onClick={() => {gotSent("empty")}} 
                        className={style.anotherMsg}
                    >
                        Send another message?
                    </button>
                </>
            )}
        </>
    )
}