import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { buildStyles, CircularProgressbar } from "react-circular-progressbar";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import editIcon from "../../../../assets/icons/panel/dashboard/pencil-edit-01-stroke-rounded 2.svg";

const PanelDashboardProgress = ({ progress }) => {
  const { t, i18n } = useTranslation();
  const isFa = i18n.resolvedLanguage === "fa";

  const [animatedProgress, setAnimatedProgress] = useState(0);

  useGSAP(() => {
    const counter = { value: 0 };

    gsap.to(counter, {
      value: progress,
      duration: 4.5,
      ease: "power2.inOut",
      onUpdate: () => setAnimatedProgress(counter.value),
    });
  }, [progress]);

  const color =
    progress == 100 ? "#3772FF" : progress > 79 ? "#DE59FF" : "#FFC619";

  return (
    <div className="your-progress order-3 w-75 h-76 py-5 bg-white dark:bg-gray-900 shadow rounded-2xl hidden lg:flex flex-col items-center justify-between">
      <div className="w-[90%] mx-auto flex items-center justify-between">
        {t("PanelDashboardProgress.text1")}
        <Link to={"/panel/profile/editProfile"} className="go-to-edit-with-progress-bar">
          <img src={editIcon} className="h-6" />
        </Link>
      </div>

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

      <div
        className={`
					w-[90%] mx-auto h-fit 
					${
						progress == 100
							? "text-(--color-primary)"
							: progress > 79
								? "text-(--color-PartCard2)"
								: "text-(--color-accountStatus)"
					} 
					text-[14px] text-center
			`}
      >
        {progress == 100
          ? t("PanelDashboardProgress.progress.text1")
          : progress > 79
            ? `${t("PanelDashboardProgress.progress.text2")}${isFa ? "%" + progress : progress + "%"} ${t("PanelDashboardProgress.progress.text3")}`
            : t("PanelDashboardProgress.progress.text4")}
      </div>
    </div>
  );
};

export { PanelDashboardProgress };