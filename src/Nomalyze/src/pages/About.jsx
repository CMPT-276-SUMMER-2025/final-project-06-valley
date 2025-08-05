import Member from '../components/Member.jsx'
import empty from '../assets/About/emptyPFP.png'
import people from '../assets/About/About-page-people.png'
import styles from '../styles/About.module.css'
import Why from '../assets/About/Why.txt?raw'
import Footer from '../components/Footer.jsx'

export default function AboutPage()
{
    return(
        <div id={styles.About}>
            <div id={styles.About1}>
                <h1 id={styles.aboutTitle}>About Nomalyze</h1>
                <h2 id={styles.members}>Team Members</h2>
                <div id={styles.memberList}>
                    <Member image={empty} name="David Xia" position="Project Manager"></Member>
                    <Member image={empty} name="Nicholas Cho" position="QA Tester"></Member>
                    <Member image={empty} name="Rio Maruyama" position="Functionality Programmer"></Member>
                    <Member image={empty} name="Mohid Rashid" position="Graphic Designer"></Member>
                </div>
            </div>

            <div id={styles.About2}>
                <div id={styles.About2Content}>
                    <div>
                        <h2>Why did we make this application?</h2>
                        <p>Our project started with a simple question: <div>How can technology be used to improve how people take care of their diet?</div> <br></br> {Why}</p>
                    </div>
                    <img src={people} alt="Two people talking to each other with speech bubbles that have question marks in them. They seem confused"></img>
                </div>
            </div>

            <Footer beigeBG={false} className={styles.foot}/>
        </div>
    )
}