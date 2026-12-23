import { useState } from "react"
import { useTranslation } from "react-i18next"
import { CheckSquare, Eye } from "react-feather"
import { myHomeworkGrid } from "../common/listGrid/listGrid"
import { HomeworkDetailModal } from "./HomeworkDetailModal"
import { HomeworkUploadModal } from "./HomeworkUploadModal"

const iconBtn = "w-9 h-9 rounded-full text-(--color-primary) hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const PanelMyHomeworkRow = ({ homework }) => {

    const { i18n } = useTranslation()

    const { hwTitle, hwDescribe, groupName, homeWorkDate } = homework

    const [modalTarget, setModalTarget] = useState(null)

    const handleDate = (date) => {
        return new Intl.DateTimeFormat(i18n.language === "fa" ? "fa-IR" : "en-US", {
            calendar: i18n.language === "fa" ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    return (
        <div
            className={`w-full flex flex-col gap-2 py-3 lg:py-0 lg:min-h-16 ${myHomeworkGrid}`}
            dir={i18n.dir()}
        >
            <div className="truncate text-lg lg:text-xl font-semibold">{hwTitle}</div>

            <div className="text-sm lg:text-base line-clamp-2 break-words">{hwDescribe}</div>

            <div className="truncate text-sm lg:text-base">{groupName}</div>

            <div className="truncate text-sm lg:text-base">{handleDate(homeWorkDate)}</div>

            <div className="flex items-center gap-1">
                <button type="button" className={iconBtn} onClick={() => setModalTarget("upload")}>
                    <CheckSquare size={18} />
                </button>

                <button type="button" className={iconBtn} onClick={() => setModalTarget("detail")}>
                    <Eye size={18} />
                </button>
            </div>

            {modalTarget === "detail" && (
                <HomeworkDetailModal
                    homework={homework}
                    date={handleDate(homeWorkDate)}
                    handleClose={() => setModalTarget(null)}
                />
            )}

            {modalTarget === "upload" && (
                <HomeworkUploadModal
                    homework={homework}
                    handleClose={() => setModalTarget(null)}
                />
            )}
        </div>
    )
}

export { PanelMyHomeworkRow }