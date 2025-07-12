import Member from '../components/Member.jsx'
import empty from '../assets/About/emptyPFP.jpg'
import people from '../assets/About/About-page-people.png'

export default function AboutPage()
{
    return(
        <>
            <div id="About1">
                <h1 id="aboutTitle">About Nomalyze</h1>
                <h2 id="members">Team Members</h2>
                <div id="memberList">
                    <Member image={empty} name="David Xia" position="Project Manager"></Member>
                    <Member image={empty} name="Nicholas Cho" position="QA Tester"></Member>
                    <Member image={empty} name="Rio Maruyama" position="Functionality Programmer"></Member>
                    <Member image={empty} name="Mohid Rashid" position="Graphic Designer"></Member>
                </div>
            </div>

            <div id="About2">
                <div>
                    <h2 className='aboutInfoTitle'>Why did we make this application?</h2>
                    <p></p>
                    <h2 className='aboutInfoTitle'>User Story</h2>
                    <p></p>
                </div>
            </div>

        </>
    )
}