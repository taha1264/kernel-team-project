import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

const AboutUsHeader = () => {

    const { t, i18n } = useTranslation()

    return (
        <div className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir={i18n.dir()}>
        
            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <h1>{t("aboutUs.header.title")}</h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-2xl transition-all">
                {t("aboutUs.header.subtitle")}
            </span>

            <Link 
                to={"/courses"}
                className="
                    text-center md:text-xl text-sm text-white 
                    bg-[#3772FF] hover:bg-[#0651ff] 
                    w-fit md:px-5 md:py-2.5 px-2.5 py-1.75
                    mx-auto rounded-4xl
                    transition-all
                "
            >
                {t("aboutUs.header.cta")}
            </Link>
        </div>
    )
}

export {AboutUsHeader}