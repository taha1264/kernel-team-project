import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { Bookmark, Mail, Watch } from "react-feather"
import { ConfirmModal } from "../../../common/confirmModal/ConfirmModal"
import { PanelAccountsModal } from "../../accounts/PanelAccountsModal"
import { removeItem } from "../../../../hooks/local-storage"
import userSettingIcon from "../../../../assets/icons/panel/user-settings-01-stroke-rounded 1.svg"
import logoutIcon from "../../../../assets/icons/panel/logout-03-stroke-rounded 1.svg"
import modalIcon from "../../../../assets/icons/authLayout/user-story-stroke-rounded (1) 1.svg"
import { useTranslation } from "react-i18next"
import dashboardIcon from "../../../../assets/icons/panel/dashboard-circle-stroke-rounded 1.svg"
import myCourseIcon from "../../../../assets/icons/panel/book-02-stroke-rounded 1.svg"
import myReserveIcon from "../../../../assets/icons/panel/time-setting-03-stroke-rounded 1.svg"
import myCourseFavIcon from "../../../../assets/icons/panel/book-bookmark-02-stroke-rounded 1.svg"
import myNewsFavIcon from "../../../../assets/icons/panel/file-bookmark-stroke-rounded 1.svg"
import profileIcon from "../../../../assets/icons/panel/user-edit-01-stroke-rounded 1.svg"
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
    { to: "/panel/tickets", note: "panelLayout.PanelNavigates.tickets", Icon: Mail },
    { to: "/panel/myEvents", note: "panelLayout.PanelNavigates.myEvents", Icon: Watch },
    { to: "/panel/myClassrooms", note: "panelLayout.PanelNavigates.myClassrooms", Icon: Bookmark },
    { to: "/panel/security", note: "panelLayout.security.SecuritySettings", icon: securityIcon },
]

const PanelBottomNav = () => {

    const { t, i18n } = useTranslation()
    const navigate = useNavigate()
    const [showLogout, setShowLogout] = useState(false)
    const [showAccounts, setShowAccounts] = useState(false)

    const logout = () => {
        setShowLogout(false)
        removeItem("token")
        navigate("/")
    }

    const [isMoreOpen, setIsMoreOpen] = useState(false)

    return (
        <div className="lg:hidden">

            <PanelAccountsModal showModal={showAccounts} setShowModal={setShowAccounts} />
            <ConfirmModal
                showModal={showLogout}
                handleConfirm={logout}
                handleCancel={() => setShowLogout(false)}
                icon={modalIcon}
                question={t("panelLayout.modal.question")}
                note={t("panelLayout.modal.note")}
                buttonsNote={t("panelLayout.modal.buttonsNote")}
            />

            {/* click outside */}
            {isMoreOpen && (
                <div className="fixed inset-0 z-[54]" onClick={() => setIsMoreOpen(false)}></div>
            )}

            {/* more menu */}
            {isMoreOpen && (
                <div dir={i18n.dir()} className="fixed bottom-20 right-3 z-[55] w-60 max-h-[calc(100dvh-6rem)] overflow-y-auto p-2 rounded-2xl bg-white dark:bg-gray-900 shadow-lg flex flex-col gap-1">
                    {moreLinks.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setIsMoreOpen(false)}
                            className="shrink-0 flex items-center gap-2 h-11 px-3 rounded-2xl text-[15px] hover:bg-(--color-background3)"
                        >
                            {item.Icon ? <item.Icon size={22} /> : <img src={item.icon} className="h-[55%] dark:invert" />}
                            {t(item.note)}
                        </NavLink>
                    ))}

                    <button
                        type="button"
                        onClick={() => { setIsMoreOpen(false); setShowAccounts(true) }}
                        className="shrink-0 flex items-center gap-2 h-11 px-3 rounded-2xl text-[15px] cursor-pointer"
                    >
                        <img src={userSettingIcon} className="h-[55%] dark:invert" />
                        {t("panelLayout.text")}
                    </button>
                    <button
                        type="button"
                        onClick={() => { setIsMoreOpen(false); setShowLogout(true) }}
                        className="shrink-0 flex items-center gap-2 h-11 px-3 rounded-2xl text-[15px] cursor-pointer text-(--color-danger)"
                    >
                        <img src={logoutIcon} className="h-[55%]" />
                        {t("panelLayout.text1")}
                    </button>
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
                            <img src={item.icon} className={`w-[55%] ${isActive ? "brightness-0 invert" : "dark:invert"}`} />
                        )}
                    </NavLink>
                ))}

                <button
                    type="button"
                    onClick={() => setIsMoreOpen(!isMoreOpen)}
                    className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
                >
                    <img src={moreIcon} className="w-[55%] dark:invert" />
                </button>
            </div>
        </div>
    )
}

export {PanelBottomNav}