import styles from "../styles/InfoCard.module.css"

function InfoCard({title, desc, image, alt}){
    return(
        <div class={`${styles.container}`}>
            <div class={`${styles.content}`}>
                    <h3>{title}</h3>
                    <p>{desc}</p>
            </div>
            <div class={`${styles.imageWrapper}`}>
                <img src={image} alt={alt} />
            </div>
        </div>
    );
}

export default InfoCard