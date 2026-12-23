import clockIcon from "../../../../assets/icons/panel/dashboard/clock-01-stroke-rounded 2.svg"
import calendarIcon from "../../../../assets/icons/panel/dashboard/calendar-03-stroke-rounded 1.svg"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

const PanelDashboardUpperPart = ({userFName , gender}) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const [systemTime, setSystemTime] = useState(new Date())

    useEffect(() => {
        const interval = setInterval(() => {
            setSystemTime(new Date())
        } , 60000)
        
        return () => clearInterval(interval)
    }, [])
    

    return (
        <div className="w-full py-3 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between" dir={i18n.dir()}>
            
            {/* greeting */}
            <div className="text-xl lg:text-3xl font-bold text-shadow-lg w-full lg:w-1/2">
                {t("panelHeader.greeting")} {gender ? userFName && t("panelHeader.gender1") + userFName : userFName && userFName + t("panelHeader.gender2")} 😍
            </div>

            {/* time */}
            <div className="w-full lg:w-1/2 flex items-center justify-between lg:justify-start gap-4 lg:gap-20">

                {/* time */}
                <div className="flex items-center gap-3">
                    {/* icon */}
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white dark:bg-(--color-body3) shadow flex items-center justify-center">
                        <img src={clockIcon} className="w-[50%]"/>
                    </div>

                    {/* clock */}
                    <div className="text-sm lg:text-base font-bold text-shadow-lg">
                        <p className="text-(--color-body) font-normal"> {t("panelHeader.time")} </p>
                        {systemTime.toLocaleTimeString("en-GB" , {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false
                        })}
                    </div>
                </div>

                {/* date */}
                <div className="flex items-center gap-3">
                    {/* icon */}
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white dark:bg-(--color-body3) shadow flex items-center justify-center">
                        <img src={calendarIcon} className="w-[50%]"/>
                    </div>

                    {/* clock */}
                    <div className="text-sm lg:text-base font-bold text-shadow-lg">
                        <p className="text-(--color-body) font-normal"> {t("panelHeader.date")} </p>
                        {systemTime.toLocaleDateString(isFa ? "fa-IR-u-ca-persian-nu-latn" : "en-US" , {
                            year: "numeric",
                            month: "long",
                            day: "2-digit"
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export {PanelDashboardUpperPart}