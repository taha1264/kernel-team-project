import { NavLink } from "react-router-dom"

const HeaderNavigates = ({navigateTo , note}) => {
    return (
        <div className="">
            <NavLink 
                to={navigateTo}
                className={({ isActive , isPending}) =>
                    isPending ? "" : 
                    isActive ? "transform transition border-b-4 lg:border-[#caaffbc3] border-[#6144935d] dark:border-[#b290ec5d] text-[0px] group-hover:text-lg lg:text-lg" : 
                    "text-[0px] group-hover:text-lg lg:text-lg"
                }
            >                        
                {note}
            </NavLink>
        </div>
    )
}

export {HeaderNavigates}