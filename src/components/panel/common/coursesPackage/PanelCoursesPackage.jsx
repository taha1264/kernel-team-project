import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import viewIcon from "../../../../assets/icons/panel/dashboard/view-stroke-rounded 1.svg"

const PanelCoursesPackage = ({course}) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const {
        courseId,
        title ,
        teacherName,
        startTime,
        cost,
        miniDescribe,
    } = course

    const handleDate = (date) => {
        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US" , {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    return (
        <div className="w-full flex items-center justify-between gap-2 py-3 lg:py-0 lg:h-13 border-b border-(--color-Footer) last:border-b-0 lg:border-b-0">

            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">
                <div className="lg:w-40 truncate text-base lg:text-xl font-semibold">
                    {title}
                </div>

                <div className="w-80 truncate text-(--color-body)">
                    {miniDescribe}
                </div>

                <div className="w-45 truncate">
                    {teacherName}
                </div>

                <div className="w-45 truncate">
                    {handleDate(startTime)}
                </div>

                <div className="hidden lg:flex w-50 truncate text-xl font-semibold items-end justify-end" dir="ltr">
                    <p className="text-[15px]"> {t("coursePackage.currency")} </p>
                    {cost?.toLocaleString() ?? "-"}
                </div>

                <Link 
                    to={`/courses/${courseId}`}
                    className="
                        w-10 h-10 lg:w-12 lg:h-12 shrink-0 rounded-full 
                        bg-white hover:bg-(--color-background3) 
                        dark:bg-gray-900 dark:hover:bg-gray-800
                        flex items-center justify-center 
                        cursor-pointer transition-colors
                    "
                >
                    <img src={viewIcon} className="w-[60%]" />
                </Link>
            </div>
    </div>
    )
}

export {PanelCoursesPackage}