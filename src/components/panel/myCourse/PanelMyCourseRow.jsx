import { Link } from "react-router-dom"
import viewIcon from "../../../assets/icons/panel/FavCourse-FavNews/view-stroke-rounded 1.svg"
// import moneyIcon from "../../../assets/icons/panel/FavCourse-FavNews/money-add-02-stroke-rounded (1) 2.svg"
import { gridCols } from "./myCourseGrid"
import { useTranslation } from "react-i18next"

const iconBtn = "w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-full hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const PanelMyCourseRow = ({course}) => {

    const { t, i18n } = useTranslation()

    const {
        cost,
    } = course

    const title = course.title ?? course.courseTitle ?? course.courseName
    const teachers = course.teachers ?? course.teacherName ?? course.teacher ?? course.fullName
    const date = course.date ?? course.startTime ?? course.startDate ?? course.lastUpdate
    const image = course.tumbImageAddress ?? course.image ?? course.imageAddress
    const courseId = course.courseId ?? course.id

    const handleDate = (value) => {
        if (!value) return "-"
        return new Intl.DateTimeFormat("fa-IR", {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(value))
    }

    return (
        <div className={`w-full flex items-center gap-3 py-2 lg:py-0 lg:h-16 ${gridCols}`} dir={i18n.dir()}>

            <img
                src={image || undefined}
                className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg object-cover bg-(--color-background2)"
            />

            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">

                <div className="truncate text-lg lg:text-xl font-semibold">
                    {title}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {teachers ?? "-"}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {handleDate(date)}
                </div>

                <div className="truncate text-lg lg:text-xl font-semibold flex items-end justify-end" dir="ltr">
                    <p className="text-sm lg:text-[15px]">{t("panelMyCourseRow.text1")}</p>
                    {cost?.toLocaleString() ?? "-"}
                </div>

                <div className="text-sm font-semibold">
                    {t("panelMyCourseRow.text1")}
                </div>
            </div>

            <div className="shrink-0 flex items-center">
                <Link to={`/courses/${courseId}`} className={iconBtn}>
                    <img src={viewIcon} className="w-[60%]" />
                </Link>

                {/* <div className={iconBtn}>
                    <img src={moneyIcon} className="w-[60%]" />
                </div> */}
            </div>
        </div>
    )
}

export {PanelMyCourseRow}