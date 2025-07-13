import '../styles/Member.css'

export default function Member(props)
{
    return(
        <div id="memCard">
            <img className="memPFPs" src={props.image} alt={props.name}></img>
            <div>
                <h3 className="memNames">{props.name}</h3>
                <h4 className="memPositions">{props.position}</h4>
            </div>
        </div>
    )
}