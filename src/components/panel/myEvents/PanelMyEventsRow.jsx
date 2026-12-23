import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { Eye } from "react-feather"
import { myEventsGrid } from "../common/listGrid/listGrid"
import { getTypeLabel } from "../../common/eventsPackage/eventHelpers"

const iconBtn = "w-9 h-9 rounded-full text-(--color-primary) hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const getEventStatus = (beginDate) => {
    const now = new Date()
    now.setHours(0, 0, 0, 0)

    const start = new Date(beginDate)
    start.setHours(0, 0, 0, 0)

    if (now < start) return "upcoming"
    if (now.getTime() === start.getTime()) return "live"
    return "finished"
}

const statusColor = {
    upcoming: "text-(--color-accountStatus)",
    live: "text-(--color-danger)",
    finished: "text-(--color-body2)",
}

const PanelMyEventsRow = ({ event }) => {

    const { t, i18n } = useTranslation()
    const navigate = useNavigate()

    const { id, title, instructorName, typeName, beginDate } = event

    const status = getEventStatus(beginDate)

    const handleDate = (date) => {
        if (!date || isNaN(new Date(date).getTime())) return ""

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
            className={`w-full flex flex-col gap-2 py-3 lg:py-0 lg:min-h-16 ${myEventsGrid}`}
            dir={i18n.dir()}
        >
            <div className="truncate text-lg lg:text-xl font-semibold">{title}</div>

            <div className="truncate text-sm lg:text-base">{instructorName}</div>

            <div className="truncate text-sm lg:text-base">{getTypeLabel(t, typeName)}</div>

            <div className="truncate text-sm lg:text-base">{handleDate(beginDate)}</div>

            <div className={`truncate text-sm lg:text-base font-semibold ${statusColor[status]}`}>
                {t(`PanelMyEvents.status.${status}`)}
            </div>

            <div className="flex items-center gap-1">
                <button
                    type="button"
                    title={t("PanelMyEvents.view")}
                    className={iconBtn}
                    onClick={() => navigate(`/events/${id}`)}
                >
                    <Eye size={18} />
                </button>
            </div>
        </div>
    )
}

export { PanelMyEventsRow }