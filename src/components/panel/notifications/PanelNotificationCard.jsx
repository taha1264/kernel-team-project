import { useMutation, useQueryClient } from "@tanstack/react-query"
import { seeNotification } from "../../../services/api/patch-data/SeeNotification"
import { useTranslation } from "react-i18next"

const PanelNotificationCard = ({notification , isSeen}) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const { id, message, createdAt } = notification

    const meetUrl = message?.match(/https?:\/\/\S+/)?.[0]

    const text = meetUrl ? message.replace(meetUrl, "").trim() : message

    const queryClient = useQueryClient()

    const seeMutation = useMutation({
        mutationFn: seeNotification,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["myNotifications"] })
            queryClient.invalidateQueries({ queryKey: ["unseenNotifications"] })
        },
        onError: (error) => {
            console.error(t("panelNotifications.toast.seeError"), error)
        },
    })

    const handleSee = () => {
        if (isSeen || seeMutation.isPending) return
        seeMutation.mutate(id)
    }

    const handleDate = (date) => {
        if (!date) return ""
        const parsed = new Date(date)
        if (isNaN(parsed.getTime())) return ""

        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Tehran",
        }).format(parsed)
    }

    return (
        <div
            onClick={handleSee}
            className={`
                w-full p-3 rounded-xl border border-(--color-Footer)
                flex items-start gap-3 transition-colors
                ${isSeen ?
                    "" :
                    "hover:bg-(--color-background3) dark:hover:bg-gray-800 cursor-pointer"
                }
                ${seeMutation.isPending ? "opacity-60" : ""}
            `}
        >

            {/* dot */}
            <span
                className={`
                    w-2.5 h-2.5 mt-1.5 shrink-0 rounded-full
                    ${isSeen ? "bg-(--color-body3)" : "bg-(--color-primary)"}
                `}
            ></span>

            {/* info */}
            <div className="flex-1 min-w-0 flex flex-col gap-1">

                <span className={`text-[15px] wrap-break-word ${isSeen ? "text-(--color-body)" : "font-semibold"}`}>
                    {text}
                </span>

                {meetUrl && (
                    <a
                        href={meetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="w-fit px-3 py-1 rounded-lg bg-(--color-primary) text-white text-sm"
                    >
                        {t("panelNotifications.joinMeet")}
                    </a>
                )}

                <span className="text-sm text-(--color-body)">
                    {handleDate(createdAt)}
                </span>
            </div>
        </div>
    )
}

export {PanelNotificationCard}