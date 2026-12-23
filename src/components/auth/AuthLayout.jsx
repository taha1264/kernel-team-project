import authLayoutLogo from "../../assets/icons/authLayout/authLogo.svg"
import feedbackImage from "../../assets/icons/authLayout/feedback.png"
import modalIcon from "../../assets/icons/authLayout/user-story-stroke-rounded (1) 1.svg"
import { Outlet, useBlocker } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { AuthStepsHandler } from "./authSteps/AuthStepsHandler"
import { ConfirmModal } from "../common/confirmModal/ConfirmModal"
import { LanguageSwitcher } from "../common/languageSwitcher/LanguageSwitcher"

const AuthLayout = () => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const exitBlocker = useBlocker(({currentLocation , nextLocation}) => 
        currentLocation.pathname.startsWith("/auth") && 
        !nextLocation.pathname.startsWith("/auth") &&
        !nextLocation.state?.skipExitBlocker
    )

    const handleConfirm = () => {
        exitBlocker.proceed()
    }

    const handleCancel = () => {
        exitBlocker.reset()
    }

    return (
        <div className="relative w-full min-h-screen flex flex-col md:min-h-0 md:h-fit md:flex-row md:justify-end md:items-center md:py-[5%]" dir={i18n.dir()}>

            {/* language switcher */}
            <div className="absolute top-6 rtl:left-6 ltr:right-6 z-10">
                <LanguageSwitcher />
            </div>

            <ConfirmModal 
                exitBlocker={exitBlocker}
                handleConfirm={handleConfirm}
                handleCancel={handleCancel}
                icon={modalIcon} 
                question={t("auth.layout.exitQuestion")} 
                note={t("auth.layout.exitNote")} 
                buttonsNote={t("auth.layout.exitConfirm")}
            />

            <img className="order-1 w-8 self-start ms-6 mt-8 md:hidden" src={authLayoutLogo}/>

            <div className="order-3 w-full pt-8 pb-10 md:order-0 md:w-[42%] md:h-full md:fixed md:rtl:right-0 md:ltr:left-0 md:top-0 md:bg-[#E4E4E4] md:p-0">

                {/* logo (desktop) */}
                <div className="hidden md:flex w-[80%] mx-auto mt-[12%] text-[#3772FF] text-lg font-bold justify-start items-center gap-[8%]">
                    <img className="w-15" src={authLayoutLogo}/>
                    <div> {t("auth.layout.academyName")} </div>
                </div>

                <AuthStepsHandler />

                {isFa && <img
                    src={feedbackImage}
                    alt={t("auth.layout.feedbackAlt")}
                    className="hidden md:block absolute bottom-[14%] rtl:right-[12.5%] ltr:left-[12.5%] w-[55%] [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
                />}
            </div>

            <div className="order-2 w-full pt-6 flex justify-center items-center md:order-none md:w-[58%] md:h-full md:pt-0 max-md:[&>div]:w-full max-md:[&>div]:flex max-md:[&>div]:justify-center">
                <Outlet />
            </div>
        </div>
    )
}

export {AuthLayout}