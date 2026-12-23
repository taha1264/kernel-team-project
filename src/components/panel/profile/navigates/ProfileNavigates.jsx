import { NavLink } from "react-router-dom"

const ProfileNavigates = ({navTo , note , classTour}) => {
    return (
        <div className="flex items-center shrink-0 w-fit h-11 rounded-4xl text-base md:text-xl font-bold">

            <NavLink
                to={navTo}
                className={({ isActive , isPending}) =>
                    isPending ? `${classTour} w-fit h-full flex items-center whitespace-nowrap` : 
                    isActive ? `${classTour} w-fit h-full whitespace-nowrap border-b-5 border-(--color-primary) flex items-center text-(--color-heading) dark:text-(--text-NightMode) transition-all` : 
                    `${classTour} w-fit h-full flex items-center whitespace-nowrap transition-colors`
                }
            >        
                {note}
            </NavLink>
        </div>
    )
}

export {ProfileNavigates}