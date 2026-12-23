import { useState } from "react"
import { NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"
import dashboardIcon from "../../../../assets/icons/panel/dashboard-circle-stroke-rounded 1.svg"
import myCourseIcon from "../../../../assets/icons/panel/book-02-stroke-rounded 1.svg"
import myReserveIcon from "../../../../assets/icons/panel/time-setting-03-stroke-rounded 1.svg"
import myCourseFavIcon from "../../../../assets/icons/panel/book-bookmark-02-stroke-rounded 1.svg"
import myNewsFavIcon from "../../../../assets/icons/panel/file-bookmark-stroke-rounded 1.svg"
import profileIcon from "../../../../assets/icons/panel/user-edit-01-stroke-rounded 1.svg"
import paymentIcon from "../../../../assets/icons/panel/money-send-02-stroke-rounded 1.svg"
import securityIcon from "../../../../assets/icons/panel/security-safe-svgrepo-com.svg"
import moreIcon from "../../../../assets/icons/panel/more-vertical-circle-01-stroke-rounded 1.svg"

const mainLinks = [
    { to: "/panel/dashboard", icon: dashboardIcon },
    { to: "/panel/myCourses", icon: myCourseIcon },
    { to: "/panel/myReserveCourses", icon: myReserveIcon },
    { to: "/panel/profile", icon: profileIcon },
]

const moreLinks = [
    { to: "/panel/myHomework", note: "panelLayout.PanelNavigates.MyHomework", icon: myCourseIcon },
    { to: "/panel/myFavCourses", note: "panelLayout.PanelNavigates.InterestOfTheCourse", icon: myCourseFavIcon },
    { to: "/panel/myFavNews", note: "panelLayout.PanelNavigates.ArticlesInterest", icon: myNewsFavIcon },
    { to: "/panel/payments", note: "panelLayout.payMent.pay", icon: paymentIcon },
    { to: "/panel/security", note: "panelLayout.security.SecuritySettings", icon: securityIcon },
]

const PanelBottomNav = () => {

    const { t } = useTranslation()

    const [isMoreOpen, setIsMoreOpen] = useState(false)

    return (
        <div className="lg:hidden">

            {/* click outside */}
            {isMoreOpen && (
                <div className="fixed inset-0 z-40" onClick={() => setIsMoreOpen(false)}></div>
            )}

            {/* more menu */}
            {isMoreOpen && (
                <div className="fixed bottom-20 left-3 z-50 w-56 p-2 rounded-2xl bg-white dark:bg-gray-900 shadow-lg flex flex-col gap-1">
                    {moreLinks.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setIsMoreOpen(false)}
                            className="flex items-center gap-2 h-11 px-3 rounded-2xl text-[15px] hover:bg-(--color-background3)"
                        >
                            <img src={item.icon} className="h-[55%]" />
                            {t(item.note)}
                        </NavLink>
                    ))}
                </div>
            )}

            {/* bar */}
            <div className="fixed bottom-0 inset-x-0 z-50 h-16 px-2 bg-white dark:bg-gray-900 shadow-[0_-2px_8px_rgba(0,0,0,0.08)] flex items-center justify-around">

                {mainLinks.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) => `
                            w-11 h-11 rounded-full flex items-center justify-center transition-colors
                            ${isActive ? "bg-(--color-primary)" : ""}
                        `}
                    >
                        {({ isActive }) => (
                            <img src={item.icon} className={`w-[55%] ${isActive ? "brightness-0 invert" : ""}`} />
                        )}
                    </NavLink>
                ))}

                <button
                    type="button"
                    onClick={() => setIsMoreOpen(!isMoreOpen)}
                    className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
                >
                    <img src={moreIcon} className="w-[55%]" />
                </button>
            </div>
        </div>
    )
}

export {PanelBottomNav}