import { useTranslation } from "react-i18next"

const FooterDescription = () => {

    const { t } = useTranslation()

    return (
        <div className="flex flex-col gap-8 w-78 order-5 md:order-2">
            {/* title */}
            <h1 className="font-bold text-2xl">
                {t("footer.academyTitle")}
            </h1>

            {/* note */}
            <span className="text-[#787878]">
                {t("footer.description")}
            </span>
        </div>
    )
}

export {FooterDescription}