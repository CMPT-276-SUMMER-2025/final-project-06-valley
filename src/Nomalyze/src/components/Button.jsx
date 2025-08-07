import React from "react"
import whitearrow from "../assets/Button/WhiteArrow.png"

/**
 * Button Component
 * 
 * A reusable button component with customizable styling variants.
 * Supports different background colors, text styles, and optional arrow icon.
 * Uses inline styles for dynamic variant application.
 * 
 * @param {Object} props - Component props
 * @param {string} props.text - The text content to display in the button
 * @param {string} [props.bvariant="green"] - Background variant ("green", "darkGreen", "darkerGreen", "greenStroke")
 * @param {string} [props.tvariant="textStyle1"] - Text variant ("textStyle1", "textStyle2")
 * @param {boolean} [props.arrow=false] - Whether to display an arrow icon
 * @param {Function} props.onClick - Click event handler function
 * 
 * @returns {JSX.Element} The styled Button component
 */
export function Button({text, bvariant = "green", tvariant="textStyle1", arrow=false, onClick}) {
    
    /**
     * Base button styles applied to all button variants
     * Defines common layout, spacing, and interaction properties
     */
    const base= {
        all: "unset",                    // Reset all default button styles
        display: "flex",                 // Use flexbox for content alignment
        flexDirection: "row",            // Arrange items horizontally
        justifyContent: "center",        // Center content horizontally
        alignItems: "center",            // Center content vertically
        padding: "0px 20px",            // Horizontal padding only
        borderRadius: "40px",           // Rounded corners
        cursor: "pointer",              // Pointer cursor on hover
        gap: "15px"                     // Space between text and arrow
    }

    /**
     * Background color variants for different button styles
     * Each variant defines specific background or border properties
     */
    const buttonVariants={
        green: {
            backgroundColor: "#0DB58A"   // Primary green background
        },

        darkGreen: {
            backgroundColor: "#0A8465"   // Darker green background
        },

        darkerGreen: {
            backgroundColor: "#243F30"   // Darkest green background
        },

        greenStroke: {
            border: "3px solid #0DB58A"  // Green border with transparent background
        }
    }

    /**
     * Text styling variants for different visual contexts
     * Defines font properties and colors for button text
     */
    const textVariants={
        
        textStyle1: {
            fontFamily: "Gabarito",      // Custom font family
            fontWeight: "600",           // Semi-bold weight
            color: "#F8FFE5"            // Light cream text color
        },

        textStyle2: {
            fontFamily: "Gabarito",      // Custom font family
            fontWeight: "600",           // Semi-bold weight
            color: "#0DB58A"            // Green text color (for outlined buttons)
        }
    }

    /**
     * Arrow icon styling
     * Small white arrow for indicating actions or navigation
     */
    const imgStyle={
        width: "10px"                   // Fixed small width for arrow icon
    }
    
    // Combine base styles with selected variant styles
    const buttonStyle = {...base, ...buttonVariants[bvariant]}
    
    // Get text styles for selected variant
    const textStyle = textVariants[tvariant];

    return (
        <button onClick={onClick} style={buttonStyle}>
            {/* Button text with applied styling */}
            <p style={textStyle}>{text}</p>
            
            {/* Conditionally render arrow icon */}
            {arrow && (
                <img style={imgStyle} src={whitearrow} alt="arrow"></img>
            )}
        </button>
    );
}

export default Button