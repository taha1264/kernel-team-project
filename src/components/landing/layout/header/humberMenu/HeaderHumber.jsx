import lightHumberLogo from "../../../../../assets/icons/landingLayout/menu-alt-03-svgrepo-comLight.svg"
import darkHumberLogo from "../../../../../assets/icons/landingLayout/menu-alt-03-svgrepo-comDark.svg"
import homeRouteLogo from "../../../../../assets/icons/landingLayout/home-01-stroke-rounded 1.svg"
import courseRouteLogo from "../../../../../assets/icons/landingLayout/book-02-stroke-rounded 1.svg"
import newsRouteLogo from "../../../../../assets/icons/landingLayout/news-01-stroke-rounded 1.svg"
import academyNameLogo from "../../../../../assets/icons/landingLayout/Untitled-1 3.svg"
import contactUsRouteLogo from "../../../../../assets/icons/landingLayout/flip-phone-stroke-rounded 1.svg"
import instagramIcon from "../../../../../assets/icons/landingLayout/instagram-stroke-rounded 1.svg"
import telegramIcon from "../../../../../assets/icons/landingLayout/telegram-stroke-rounded 1.svg"
import { useState } from "react"
import { createPortal } from "react-dom"
import { useTranslation } from "react-i18next"
import { HeaderHumberNavigate } from "./humberNavigate/HeaderHumberNavigate"
import { Link } from "react-router-dom"
import { AuthAndDark } from "../authAndDark/AuthAndDark"
import { LanguageSwitcher } from "../../../../common/languageSwitcher/LanguageSwitcher"
import { PanelNotifications } from "../../../../panel/notifications/PanelNotifications"

const HeaderHumber = ({isDark , setIsDark , academyLogo}) => {

    const { t, i18n } = useTranslation()

    const [humberMenu, setHumberMenu] = useState(false)

    return (
        <div className="lg:hidden">

            {/* humber button */}
            <img
                onClick={() => setHumberMenu(true)}
                src={isDark ? darkHumberLogo : lightHumberLogo}
                className="w-10 cursor-pointer"
            />

            {createPortal(
                <div className="lg:hidden">

                    {/* overlay */}
                    <div
                        onClick={() => setHumberMenu(false)}
                        className={`
                            fixed inset-0 z-40 bg-black/40
                            transition-opacity duration-300
                            ${humberMenu ? "opacity-100" : "opacity-0 pointer-events-none"}
                        `}
                    />

                    {/* panel */}
                    <div
                        dir={i18n.dir()}
                        className={`
                            fixed bottom-0 left-0 z-50
                            w-full md:w-1/2 max-h-[85vh] overflow-y-auto
                            flex flex-col items-center
                            bg-white dark:bg-gray-900
                            max-md:rounded-t-4xl
                            transition-transform duration-300
                            ${humberMenu ? "translate-y-0 shadow-[0_-4px_5px_#ccc] dark:shadow-none" : "translate-y-full"}
                        `}
                    >

                        <div className="w-full flex justify-end items-center gap-3 px-4 pt-3">
                            <LanguageSwitcher />

                            <AuthAndDark
                                isDark={isDark}
                                setIsDark={setIsDark}
                                parentStyle="flex items-center gap-3 scale-75 origin-left"
                            />
                            <PanelNotifications />

                            <p
                                onClick={() => setHumberMenu(false)}
                                className="px-4 py-0.5 cursor-pointer border border-(--color-danger) text-(--color-danger) hover:bg-(--color-danger) hover:text-white rounded-4xl transition-colors"
                            >
                                {t("header.close")}
                            </p>
                        </div>

                        {/* navigates */}
                        <div className="w-[90%] h-fit flex flex-col gap-2 mt-4 pb-3 border-b border-[#E4E4E4]">

                            {/* home */}
                            <HeaderHumberNavigate
                                icon={homeRouteLogo}
                                navTo={"/"}
                                title={t("header.home")}
                                note={t("header.homeNote")}
                            />

                            {/* courses */}
                            <HeaderHumberNavigate
                                icon={courseRouteLogo}
                                navTo={"/courses"}
                                title={t("header.courses")}
                                note={t("header.coursesNote")}
                            />

                            {/* news */}
                            <HeaderHumberNavigate
                                icon={newsRouteLogo}
                                navTo={"/news"}
                                title={t("header.news")}
                                note={t("header.newsNote")}
                            />

                            {/* contact us */}
                            <HeaderHumberNavigate
                                icon={contactUsRouteLogo}
                                navTo={"/contactUs"}
                                title={t("header.contactUs")}
                                note={""}
                            />
                        </div>

                        {/* humber footer */}
                        <div className="flex w-[90%] justify-between items-center my-2">

                            {/* logo */}
                            <div className="flex justify-center items-center gap-2 w-fit">
                                <img src={academyLogo} className="w-8" />
                                <img src={academyNameLogo} className="h-8 mt-3" />
                            </div>

                            {/* socials */}
                            <div className="flex gap-3 w-fit">
                                <Link to={""}>
                                    <img src={telegramIcon} />
                                </Link>

                                <Link to={""}>
                                    <img src={instagramIcon} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    )
}

export {HeaderHumber}