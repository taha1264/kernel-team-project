import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import footerIcon from "../../../../../assets/icons/landingLayout/Untitled-1 2.svg"
import instagramIcon from "../../../../../assets/icons/landingLayout/instagram-stroke-rounded 1.svg"
import telegramIcon from "../../../../../assets/icons/landingLayout/telegram-stroke-rounded 1.svg"

const FooterLogoAndSocial = () => {

    const { t } = useTranslation()

    const linkStyle = [
        "w-fit rounded-4xl shadow-[0_0_2px_#ccc] hover:shadow-[0_0_6px_#ccc] flex gap-2 py-1.5 px-4 transition-all bg-[#FEFDFF] dark:bg-gray-400"
    ]

    return (
        <div className="flex flex-col gap-5 order-1">

            {/* logo */}
            <img src={footerIcon} className="w-25"/>

            {/* instagram */}
            <Link to={""} className={linkStyle}>
                <img src={instagramIcon} className="" />
                <span className="text-[#FF4242]"> {t("footer.instagram")} </span>
            </Link>

            {/* telegram */}
            <Link to={""} className={linkStyle}>
                <img src={telegramIcon} className="" />
                <span className="text-[#3772FF]"> {t("footer.telegram")} </span>
            </Link>
        </div>
    )
}

export {FooterLogoAndSocial}