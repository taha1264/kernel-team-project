import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { CheckSquare, Eye, PlusCircle } from "react-feather"
import { ticketGrid } from "../common/listGrid/listGrid"
import { patchCloseTicketUser } from "../../../services/api/patch-data/PatchTickets"

const iconBtn = "w-9 h-9 rounded-full text-(--color-primary) hover:bg-(--color-background3) flex items-center justify-center cursor-pointer transition-colors"

const TicketRow = ({ ticket, handleReview }) => {

    const { t, i18n } = useTranslation()

    const { id, title, supporterId, updateDate, isDone } = ticket

    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: patchCloseTicketUser,
        onSuccess: () => {
            toast.success(t("panelTickets.toast.success"))
            queryClient.invalidateQueries({ queryKey: ["tickets"] })
        },
        onError: (error) => {
            toast.error(error.message)
        },
    })

    const handleDate = (date) => {
        return new Intl.DateTimeFormat(i18n.language === "fa" ? "fa-IR" : "en-US", {
            calendar: i18n.language === "fa" ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    const currentStatus = isDone
        ? { text: t("panelTickets.button.textClose1"), className: "bg-red-100 text-red-600" }
        : supporterId
            ? { text: t("panelTickets.supporterId.text1"), className: "bg-blue-100 text-blue-600" }
            : { text: t("panelTickets.supporterId.text2"), className: "bg-amber-100 text-amber-600" }

    const handleAction = () => {
        if (isDone) handleReview(id)
        else mutate(id)
    }

    return (
        <div
            className={`w-full flex flex-col gap-2 py-3 lg:py-0 lg:min-h-16 ${ticketGrid}`}
            dir={i18n.dir()}
        >
            <div className="truncate text-lg lg:text-xl font-semibold">{title}</div>

            <div className="truncate text-sm lg:text-base">
                {supporterId ?? t("panelTickets.supporterId.text3")}
            </div>

            <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs ${currentStatus.className}`}>
                    {currentStatus.text}
                </span>
            </div>

            <div className="truncate text-sm lg:text-base">{handleDate(updateDate)}</div>

            <div className="flex items-center gap-1">
                <Link
                    to={`/panel/tickets/${id}`}
                    title={t("panelTickets.textButton1")}
                    className={iconBtn}
                >
                    <Eye size={18} />
                </Link>

                <button
                    type="button"
                    disabled={isPending}
                    onClick={handleAction}
                    title={isDone ? t("panelTickets.button.textAdd") : t("panelTickets.button.textClose2")}
                    className={`${iconBtn} disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                    {isDone ? <PlusCircle size={18} /> : <CheckSquare size={18} />}
                </button>
            </div>
        </div>
    )
}

export { TicketRow }