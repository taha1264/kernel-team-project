import { useTranslation } from "react-i18next"

const ContactUsHeader = () => {

    const { t, i18n } = useTranslation()

    return (
        <div className="w-[90%] mx-auto my-17 flex flex-col gap-5" dir={i18n.dir()}>
        
            <div className="flex items-center gap-3 md:text-5xl text-3xl mx-auto transition-all">
                <h1>{t("contactUs.header.title")}</h1>
            </div>

            <span className="md:w-130 w-fit m-auto text-[#787878] text-center md:text-xl text-2xl transition-all">
                {t("contactUs.header.subtitle")}
            </span>
        </div>
    )
}

export {ContactUsHeader}