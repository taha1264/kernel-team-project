import { AboutJourneyPack } from "./journeyPack/AboutJourneyPack"
import proIcon from "../../../../assets/icons/aboutUs/SVG9.svg"
import vidIcon from "../../../../assets/icons/aboutUs/SVG7.svg"
import licenseIcon from "../../../../assets/icons/aboutUs/SVG(3).svg"
import mailIcon from "../../../../assets/icons/aboutUs/SVG(2).svg"
import { useTranslation } from "react-i18next"

const AboutJourney = () => {

    const { t, i18n } = useTranslation()

    return (
        <div className="mt-30 py-10 bg-(--color-primary-hard2) dark:bg-(--color-primary-hard) transition-colors text-white">
            <div className="flex flex-col items-center gap-4 text-center" dir={i18n.dir()}>
                <h1 className="text-4xl font-bold">
                    {t("aboutUs.journey.title")}
                </h1>
                <span className="text-(--color-Footer)">
                    {t("aboutUs.journey.subtitle")}
                </span>
            </div>

            <div 
                dir={i18n.dir()}
                className={`
                    w-full h-max my-12 
                    flex flex-row
                    flex-wrap gap-8 
                    justify-center items-center
                `}
            >
                <AboutJourneyPack 
                    icon={proIcon} 
                    title={t("aboutUs.journey.experts.title")} 
                    desc={t("aboutUs.journey.experts.desc")} 
                />

                <AboutJourneyPack 
                    icon={vidIcon} 
                    title={t("aboutUs.journey.anything.title")} 
                    desc={t("aboutUs.journey.anything.desc")} 
                />

                <AboutJourneyPack 
                    icon={licenseIcon} 
                    title={t("aboutUs.journey.certificate.title")} 
                    desc={t("aboutUs.journey.certificate.desc")} 
                />

                <AboutJourneyPack 
                    icon={mailIcon} 
                    title={t("aboutUs.journey.email.title")} 
                    desc={t("aboutUs.journey.email.desc")} 
                />
            </div>
        </div>
    )
}

export {AboutJourney}