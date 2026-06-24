import starFilled from "../assets/star-filled.png"
import starEmpty from "../assets/star-empty.png"

export default function Star(props) {

    
     
    return (
        <div className="info">
                    <button
                        aria-pressed={props.isfilled}
                        aria-label={props.isfilled ? "Remove from favorites" : "Add to favorites"}
                        className="favorite-button"
                        onClick={props.onclick}
                    >
                        <img
                            src={props.isfilled ? starFilled : starEmpty}
                            alt={props.isfilled ? "filled star icon" : "empty star icon"}
                            className="favorite"
                        />
                    </button>
        </div>
    )
}