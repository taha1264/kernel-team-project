import { Link } from "react-router-dom"

const HeaderHumberNavigate = ({icon , navTo , title , note}) => {
    return (
        <div className="flex justify-between items-center w-full">
            <Link to={navTo} className="flex justify-center gap-3">
                <img src={icon} className="h-5"/>

                {title}
            </Link>

            {/* note */}
            <div className="text-[#787878] text-sm max-w-40 text-nowrap truncate">
                {note}
            </div>
        </div>
    )
}

export {HeaderHumberNavigate}