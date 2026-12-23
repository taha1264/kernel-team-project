import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import noticeIcon from "../../../assets/icons/panel/notification-02-stroke-rounded 1.svg"
import { Loading } from "../../common/loading/Loading"
import { getMyNotifications } from "../../../services/api/get-data/GetMyNotifications"
import { getUnseenNotifications } from "../../../services/api/get-data/GetUnseenNotifications"
import { PanelNotificationCard } from "./PanelNotificationCard"
import { useTranslation } from "react-i18next"

const PanelNotifications = () => {

    const { t, i18n } = useTranslation()

    const [showList, setShowList] = useState(false)

    const unseenQuery = useQuery({
        queryKey: ["unseenNotifications"],
        queryFn: getUnseenNotifications,
        refetchInterval: 10000,
    })

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["myNotifications"],
        queryFn: getMyNotifications,
        enabled: showList,
        refetchInterval: showList ? 10000 : false,
    })

    useEffect(() => {
        if (unseenQuery.isError) console.error(t("panelNotifications.toast.unseenError"), unseenQuery.error)
        if (isError) console.error(t("panelNotifications.toast.listError"), error)
    }, [unseenQuery.isError , unseenQuery.error , isError , error , t])

    const unseenData = unseenQuery.data

    const unseenNotifications = Array.isArray(unseenData) ? unseenData : (unseenData?.notifications ?? unseenData?.data ?? unseenData?.result ?? [])

    const getTime = (item) => new Date(item.createdAt ?? item.createDate ?? item.createdDate ?? item.insertDate ?? item.date ?? "").getTime()

    const notificationsList = (Array.isArray(data) ? data : (data?.notifications ?? data?.data ?? data?.result ?? [])).slice()

    const hasDates = notificationsList.every((item) => !isNaN(getTime(item)))

    const notifications = hasDates ?
        notificationsList.sort((a, b) => getTime(b) - getTime(a)) :
        notificationsList.reverse()

    const unseenIds = new Set(unseenNotifications.map((item) => item.id))

    const unseenCount = unseenNotifications.length

    return (
        <div className="relative">

            {/* bell */}
            <div
                onClick={() => setShowList(!showList)}
                className="
                    handle-notice-btn
                    w-12 h-12 rounded-full
                    shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
                    dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff]
                    flex justify-center items-center
                    cursor-pointer transition-all relative
                "
            >
                <img src={noticeIcon} className="w-[50%] dark:invert" />

                {unseenCount > 0 && (
                    <span
                        className="
                            min-w-5 h-5 px-1 rounded-full
                            bg-(--color-danger) text-white text-xs
                            absolute -top-1 -right-1
                            flex justify-center items-center
                        "
                    >
                        {unseenCount > 9 ? "9+" : unseenCount}
                    </span>
                )}
            </div>

            {showList && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowList(false)}></div>

                    {/* list */}
                    <div
                        className="
                            w-80 max-w-[85vw] p-4
                            bg-white dark:bg-gray-900
                            shadow-[0_0_20px_#777] rounded-2xl
                            absolute top-14 end-0 z-50
                            flex flex-col gap-3
                        "
                        dir={i18n.dir()}
                    >

                        {/* header */}
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl">
                                {t("panelNotifications.title")}
                            </h2>

                            {unseenCount > 0 && (
                                <span className="text-sm text-(--color-primary)">
                                    {t("panelNotifications.unseen", { count: unseenCount })}
                                </span>
                            )}
                        </div>

                        {/* notifications */}
                        <div className="max-h-80 overflow-y-auto flex flex-col gap-2">
                            {isPending ? (
                                <Loading hero={false} lines={3} />
                            ) : isError ? (
                                <p className="text-lg text-(--color-danger) mx-auto my-6 w-fit">{t("panelNotifications.error")}</p>
                            ) : notifications.length === 0 ? (
                                <p className="text-(--color-body) mx-auto my-6 w-fit">{t("panelNotifications.empty")}</p>
                            ) : (
                                notifications.map((notification) => (
                                    <PanelNotificationCard
                                        key={notification.id}
                                        notification={notification}
                                        isSeen={!unseenIds.has(notification.id)}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export {PanelNotifications}