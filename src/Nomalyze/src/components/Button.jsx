
import whitearrow from "../assets/Button/WhiteArrow.png"

export function Button({text, bvariant = "green", tvariant="textStyle1", arrow=false, onClick}) {
    const base= {
        all: "unset",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: "0px 20px", 
        borderRadius: "40px",
        cursor: "pointer",
        gap: "15px"
    }

    const buttonVariants={
        green: {
            backgroundColor: "#0DB58A"
        },

        darkGreen: {
            backgroundColor: "#0A8465"
        },

        darkerGreen: {
            backgroundColor: "#243F30"
        },

        greenStroke: {
            border: "3px solid #0DB58A"
        }
    }

    const textVariants={
        
        textStyle1: {
            fontFamily: "Gabarito",
            fontWeight: "600",
            color: "#F8FFE5"
        },

        textStyle2: {
            fontFamily: "Gabarito",
            fontWeight: "600",
            color: "#0DB58A"
        }
    }

    const imgStyle={
        width: "10px"
    }
    
    const buttonStyle = {...base, ...buttonVariants[bvariant]}
    const textStyle = textVariants[tvariant];

    return (
        <button onClick={onClick} style={buttonStyle}>
            <p style={textStyle}>{text}</p>
            {arrow && (
                <img style={imgStyle} src={whitearrow} alt="arrow"></img>
            )}
        </button>
    );
}

export default Button

