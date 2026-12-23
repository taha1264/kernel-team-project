import { useTranslation } from "react-i18next"

const MarqueeContent = () => {

    const { t } = useTranslation()

    return (
        <div className="flex items-center w-fit">

            <div className="box flex shrink-0 px-3 mx-6 my-4">
                <div className="whitespace-nowrap shrink-0 w-max flex flex-row flex-nowrap">
                    {t("MarqueeContent.textMarquee.content")} 
                </div>
            </div>
        </div>
    )
}

export {MarqueeContent}