import { useTranslation } from "react-i18next"
import { FooterDescription } from "./description/FooterDescription"
import { FooterLogoAndSocial } from "./logoAndSocial/FooterLogoAndSocial"
import { FooterNavigating } from "./navigating/FooterNavigating"

const Footer = () => {

    const { t, i18n } = useTranslation()

    const pagesGuideProps = {
        title:t("footer.pages"),
        firstLinkTitle:t("footer.home"),
        firstLinkTo:"/",
        secondLinkTitle:t("footer.courses"),
        secondLinkTo:"/courses",
        thirdLinkTitle:t("footer.news"),
        thirdLinkTo:"/news",
    }

    const aboutUsGuideProps = {
        title:t("footer.aboutTitle"),
        firstLinkTitle:t("footer.teachers"),
        firstLinkTo:"/teachers",
        secondLinkTitle:t("footer.aboutUs"),
        secondLinkTo:"/aboutUs",
        thirdLinkTitle:t("footer.contactUs"),
        thirdLinkTo:"/contactUs",
    }

    return (
        <div className="w-[90%] h-fit ml-[3%] my-15 pb-18 pt-10 bg-[#f4f4f4] dark:bg-gray-800 rounded-4xl" dir={i18n.dir()}>
            <div className="w-[94%] h-fit mr-[1%] pb-8 border-b-2 border-[#e4e4e4] flex flex-wrap justify-between gap-2">

                {/* logo and social media */}
                <FooterLogoAndSocial />

                {/* description */}
                <FooterDescription />

                {/* pages guide */}
                <FooterNavigating guideProps={pagesGuideProps}/>

                {/* about us guide */}
                <FooterNavigating guideProps={aboutUsGuideProps}/>

                {/* symbol */}
                <div 
                    className="
                        w-30 h-30 flex items-center 
                        text-lg font-semibold text-center 
                        bg-[#D9D9D9] dark:bg-gray-400 
                        order-2 md:order-5
                    "
                >
                    {t("footer.trustSymbol")}
                </div>
            </div>
        </div>
    )
}

export {Footer}