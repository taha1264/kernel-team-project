import { useState } from "react"
import { buildStyles, CircularProgressbar } from "react-circular-progressbar"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import 'react-circular-progressbar/dist/styles.css';
import { useTranslation } from "react-i18next";

const PanelEditProcess = ({ userInfo }) => {

    const { t, i18n } = useTranslation()

    const progress = userInfo

    const [animatedProgress, setAnimatedProgress] = useState(0)

    useGSAP(() => {
        const counter = { value: 0 }

        gsap.to(counter, {
            value: progress ?? 0,
            duration: 4.5,
            ease: "power2.inOut",
            onUpdate: () => setAnimatedProgress(counter.value),
        })
    }, [progress])

    const color = progress == 100 ? "#3772FF" : progress > 79 ? "#DE59FF" : "#FFC619"

    return (
        <div className="panel-profile-process-in-edit px-3 py-3 w-full md:w-auto h-fit rounded-2xl flex flex-col items-center md:items-stretch gap-5 border-2 border-(--color-Footer)">

            <p className=""> 
                {t("panelEdit.textProgress")}
            </p>

            {/* Percent */}
            <CircularProgressbar 
                styles={buildStyles({
                    pathColor: color,
                    trailColor: "#F0F0F0",
                    textColor: color,
                    pathTransitionDuration: 0,
                })}
                className="w-35 h-35 text-2xl" 
                value={animatedProgress} 
                text={`${Math.round(animatedProgress)}%`} 
            />

            {/* Note */}
            <div 
                className={`
                    w-full max-w-55 h-fit 
                    text-center text-[14px]
                    ${progress == 100 ? "text-(--color-primary)" : 
                    progress > 79 ? "text-(--color-PartCard2)" : 
                    "text-(--color-accountStatus)"} 
                `}>
                {progress == 100 ? t("PanelDashboardProgress.progress.text1") : progress > 79 ? `${t("PanelDashboardProgress.progress.text2")} ${"%" + progress} ${t("PanelDashboardProgress.progress.text3")}` : t("PanelDashboardProgress.progress.text4") }
            </div>
        </div>
    )
}

export {PanelEditProcess}