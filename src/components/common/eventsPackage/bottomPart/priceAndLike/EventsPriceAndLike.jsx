import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

const EventsPriceAndLike = ({id , cost, coursesStyleType}) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    return (
        <div className="w-full flex items-center gap-1 justify-between text-lg" dir={isFa && !coursesStyleType ? "rtl" : "ltr"}>
            {/* right */}
            <Link to={`/events/${id}`} className="max-w-[55%] flex items-end text-[15px] p-2 rounded-4xl text-white truncate bg-[#3772FF]" dir="ltr">
                <p> {t("events.viewDetails")} </p>
            </Link>

            {/* left */}
            <div className="w-[40%] flex items-center justify-between" dir="ltr">
                {/* dislike */}
                <div title={cost} className="w-fit max-w-full flex items-center gap-1 truncate">
                    <span className="truncate max-w-full">{cost === 0 ? t("events.free") : `${cost} ${t("coursePackage.currency")}`}</span>
                </div>
            </div>
        </div>
    )
}

export {EventsPriceAndLike}