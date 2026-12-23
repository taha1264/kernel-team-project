import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import deleteIcon from "../../../assets/icons/panel/FavCourse-FavNews/cancel-01-stroke-rounded 1.svg"
import reserveIcon from "../../../assets/icons/panel/FavCourse-FavNews/book-download-stroke-rounded 1.svg"
import { favNewsGrid } from "../common/listGrid/listGrid"
import { deleteFavoriteNews } from "../../../services/api/delete-data/DeleteFavoriteNews"
import { useTranslation } from "react-i18next"

const iconBtn = "w-9 h-9 lg:w-10 lg:h-10 shrink-0 rounded-full hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const PanelFavNewsRow = ({news}) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const {
        favoriteId,
        title,
        auther,
        currentImageAddressTumb,
    } = news

    const about = news.news?.miniDescribe
    const insertDate = news.news?.insertDate

    const queryClient = useQueryClient()

    const deleteMutation = useMutation({
        mutationFn: deleteFavoriteNews,
        onSuccess: () => {
            toast.success(t("panelFavNewsRow.toast.success"))
            queryClient.invalidateQueries({ queryKey: ["favNews"] })
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error(`${t("panelFavNewsRow.toast.error")} ${error.message}`)
        },
    })

    const handleDelete = () => {
        deleteMutation.mutate(favoriteId)
    }

    const handleDate = (date) => {
        if (!date) return ""
        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    return (
        <div className={`w-full flex items-center gap-3 py-2 lg:py-0 lg:h-16 ${favNewsGrid}`} dir={i18n.dir()}>

            {currentImageAddressTumb ? (
                <img
                    src={currentImageAddressTumb}
                    className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg object-cover bg-(--color-background2)"
                />
            ) : (
                <div className="w-16 h-16 lg:w-20 lg:h-14 shrink-0 rounded-lg bg-(--color-background2)"></div>
            )}

            <div className="flex-1 min-w-0 flex flex-col gap-1 lg:contents">

                <div className="truncate text-lg lg:text-xl font-semibold">
                    {title}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {about}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {auther}
                </div>

                <div className="truncate text-sm lg:text-base">
                    {handleDate(insertDate)}
                </div>
            </div>

            <div className="shrink-0 flex items-center">
                <div className={iconBtn}>
                    <img src={reserveIcon} className="w-[60%]" />
                </div>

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

export {PanelFavNewsRow}