import styles from "../styles/InfoCard.module.css"

/**
 * InfoCard Component
 * 
 * A reusable card component for displaying information with title, description, and image.
 * Provides a consistent layout for presenting content in a card format.
 * Commonly used for feature highlights, service descriptions, or informational content.
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - The main heading/title for the card
 * @param {string} props.desc - The description text content
 * @param {string} props.image - URL/path to the image to display
 * @param {string} props.alt - Alt text for the image (accessibility)
 * 
 * @returns {JSX.Element} The InfoCard component with styled content and image
 */
function InfoCard({title, desc, image, alt}){
    return(
        <div class={`${styles.container}`}>
            {/* Content section with title and description */}
            <div class={`${styles.content}`}>
                {/* Card title/heading */}
                <h3>{title}</h3>
                
                {/* Card description text */}
                <p>{desc}</p>
            </div>
            
            {/* Image section */}
            <div class={`${styles.imageWrapper}`}>
                <img src={image} alt={alt} />
            </div>
        </div>
    );
}

export default InfoCard