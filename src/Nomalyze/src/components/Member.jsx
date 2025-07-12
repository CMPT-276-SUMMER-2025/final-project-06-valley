
export default function Member(props)
{
    return(
        <>
            <img className="memPFPs" href={props.image} alt={props.name}></img>
            <h3 className="memNames">{props.name}</h3>
            <h4 className="memPositions">{props.position}</h4>
        </>
    )
}