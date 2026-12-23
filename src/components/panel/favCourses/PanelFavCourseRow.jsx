import { Link } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import deleteIcon from "../../../assets/icons/panel/FavCourse-FavNews/cancel-01-stroke-rounded 1.svg"
import reserveIcon from "../../../assets/icons/panel/FavCourse-FavNews/book-download-stroke-rounded 1.svg"
import viewIcon from "../../../assets/icons/panel/dashboard/view-stroke-rounded 1.svg"
import { favCoursesGrid } from "../common/listGrid/listGrid"
import { addCourseReserve } from "../../../services/api/post-data/AddCourseReserve"
import { deleteCourseFavorite } from "../../../services/api/delete-data/DeleteCourseFavorite"
import { useTranslation } from "react-i18next"

const iconBtn = "w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-full hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const PanelFavCourseRow = ({course}) => {

    const { t, i18n } = useTranslation()

    const {
        courseId,
        favoriteId,
        courseTitle,
        teacheName,
        imageAddress,
        cost,
    } = course

    const startTime = course.course?.startTime

    const queryClient = useQueryClient()

    const reserveMutation = useMutation({
        mutationFn: addCourseReserve,
        onSuccess: () => {
            toast.success(t("panelFavCoursesRow.toast.success1"))
            queryClient.invalidateQueries({ queryKey: ["courseReserve"] })
        },
        onError: (error) => {
            toast.error(t("panelFavCoursesRow.toast.error")+ error.message)
        },
    })

    const handleReserve = () => {
        reserveMutation.mutate({ courseId })
    }

    const deleteMutation = useMutation({
        mutationFn: deleteCourseFavorite,
        onSuccess: () => {
            toast.success(t("panelFavCoursesRow.toast.success2"))
            queryClient.invalidateQueries({ queryKey: ["favCourses"] })
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error(t("panelFavCoursesRow.toast.error") + error.message)
        },
    })

    const handleDelete = () => {
        deleteMutation.mutate(favoriteId)
    }

    const handleDate = (date) => {
        if (!date) return ""
        const parsed = new Date(date)
        if (isNaN(parsed.getTime())) return ""

        return new Intl.DateTimeFormat("fa-IR", {
            calendar: "persian",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(parsed)
    }

    return (
        <div className={`w-full flex items-center gap-3 py-2 lg:py-0 lg:h-16 ${favCoursesGrid}`} dir={i18n.dir()}>

            {imageAddress ? (
                <img
                    src={imageAddress}
                    className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg object-cover bg-(--color-background2)"
                />
            ) : (
                <div className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg bg-(--color-background2)"></div>
            )}

            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">

                <div className="truncate text-lg lg:text-xl font-semibold">
                    {courseTitle}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {teacheName}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {handleDate(startTime)}
                </div>

                <div className="truncate text-lg lg:text-xl font-semibold flex items-end justify-end" dir="ltr">
                    <p className="text-sm lg:text-[15px]">{t("panelFavCoursesRow.money")}</p>
                    {cost?.toLocaleString() ?? "-"}
                </div>
            </div>

            {/* icons */}
            <div className="shrink-0 flex items-center">
                <Link to={`/courses/${courseId}`} className={iconBtn}>
                    <img src={viewIcon} className="w-[60%]" />
                </Link>

                <button
                    type="button"
                    onClick={handleReserve}
                    disabled={reserveMutation.isPending}
                    className={`${iconBtn} disabled:opacity-50`}
                >
                    <img src={reserveIcon} className="w-[60%]" />
                </button>

                <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleteMutation.isPending}
                    className={`${iconBtn} disabled:opacity-50`}
                >
                    <img src={deleteIcon} className="w-[60%]" />
                </button>
            </div>
        </div>
    )
}

export {PanelFavCourseRow}