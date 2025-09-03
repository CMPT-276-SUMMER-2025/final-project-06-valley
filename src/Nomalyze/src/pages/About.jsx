import Member from '../components/Member.jsx'
import empty from '../assets/About/emptyPFP.png'
import david from '../assets/About/David.png'
import rio from '../assets/About/Rio.jpg'
import nick from '../assets/About/Nick.jpg'
import mohid from '../assets/About/Mohid.jpg'
import people from '../assets/About/About-page-people.png'
import styles from '../styles/About.module.css'
import Why from '../assets/About/Why.txt?raw' // Import text file as raw string
import Footer from '../components/Footer.jsx'
import ChatBot from "../components/ChatBot";

/**
 * AboutPage Component
 * 
 * A comprehensive about page that showcases the Nomalyze team and project motivation.
 * Features team member profiles with images and roles, along with project background information.
 * Uses imported text content and displays it alongside illustrative imagery.
 * Uses consistent container alignment with navbar and other pages.
 * 
 * @returns {JSX.Element} The complete About page with team section and project description
 */
export default function AboutPage()
{
    return(
        <div id={styles.About}>
            {/* Top section containing team information */}
            <div id={styles.About1}>
                <div className={styles.about1Container}>
                    {/* Main page title */}
                    <h1 id={styles.aboutTitle}>About Nomalyze</h1>
                    
                    {/* Team members section header */}
                    <h2 id={styles.members}>Team Members</h2>
                    
                    {/* Team member profiles container */}
                    <div id={styles.memberList}>
                        {/* Individual team member cards with images, names, and positions */}
                        <Member 
                            image={david} 
                            name="David Xia" 
                            position="Project Manager"
                        />
                        <Member 
                            image={nick} 
                            name="Nicholas Cho" 
                            position="QA Tester"
                        />
                        <Member 
                            image={rio} 
                            name="Rio Maruyama" 
                            position="Functionality Programmer"
                        />
                        <Member 
                            image={mohid} 
                            name="Mohid Rashid" 
                            position="Graphic Designer"
                        />
                    </div>
                </div>
            </div>

            {/* Bottom section containing project motivation and background */}
            <div id={styles.About2}>
                <div className={styles.about2Container}>
                    <div id={styles.About2Content}>
                        {/* Project motivation content */}
                        <div>
                            <h2>Why did we make this application?</h2>
                            <p>
                                Our project started with a simple question: 
                                {/* Wrapped in div for styling purposes */}
                                <div>How can technology be used to improve how people take care of their diet?</div> 
                                <br />
                                {/* Display imported text content from Why.txt file */}
                                {Why}
                            </p>
                        </div>
                        
                        {/* Illustrative image showing the concept of dietary confusion/questions */}
                        <img 
                            src={people} 
                            alt="Two people talking to each other with speech bubbles that have question marks in them. They seem confused"
                        />
                    </div>
                </div>
            </div>

            {/* Footer component with green background theme */}
            <Footer beigeBG={false} className={styles.foot}/>
            <ChatBot />
        </div>
    )
}