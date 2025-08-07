import '../styles/Member.css'

/**
 * Member Component
 * 
 * A reusable component for displaying team member information.
 * Renders a member card with profile picture, name, and position.
 * Typically used in "About Us" or team pages to showcase team members.
 * 
 * @param {Object} props - Component props
 * @param {string} props.image - URL/path to the member's profile image
 * @param {string} props.name - Full name of the team member
 * @param {string} props.position - Job title or role of the team member
 * 
 * @returns {JSX.Element} The Member card component with image and text
 */
export default function Member(props)
{
    return(
        <div id="memCard">
            {/* Member profile picture */}
            <img className="memPFPs" src={props.image} alt={props.name}></img>
            
            {/* Member information container */}
            <div>
                {/* Member name heading */}
                <h3 className="memNames">{props.name}</h3>
                
                {/* Member position/title */}
                <h4 className="memPositions">{props.position}</h4>
            </div>
        </div>
    )
}