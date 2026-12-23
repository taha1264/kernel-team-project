import teacherIcon from "../../../../assets/icons/aboutUs/SVG.svg"
import courseIcon from "../../../../assets/icons/aboutUs/SVG(1).svg"
import licenseIcon from "../../../../assets/icons/aboutUs/Vector.svg"
import { AboutSkillPackage } from "./skillPack/AboutSkillPackage"
import { useTranslation } from "react-i18next"

const AboutSkills = () => {

    const { t, i18n } = useTranslation()

    return (
        <div className="my-30 ">
            <div className="flex flex-col items-center gap-4 text-center">
                <h1 className="text-4xl font-bold">
                    {t("aboutUs.skills.title")}
                </h1>
                <span className="text-(--color-body)">
                    {t("aboutUs.skills.subtitle")}
                </span>
            </div>

            <div 
                dir={i18n.dir()}
                className={`
                    w-full h-max my-12 
                    flex flex-row
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                <AboutSkillPackage 
                    icon={teacherIcon} 
                    title={t("aboutUs.skills.teachers.title")} 
                    desc={t("aboutUs.skills.teachers.desc")} 
                    bgcolor="--color-primary"
                />

                <AboutSkillPackage 
                    icon={courseIcon} 
                    title={t("aboutUs.skills.courses.title")} 
                    desc={t("aboutUs.skills.courses.desc")}
                    bgcolor="--color-PartCard2"
                />

                <AboutSkillPackage 
                    icon={licenseIcon} 
                    title={t("aboutUs.skills.license.title")} 
                    desc={t("aboutUs.skills.license.desc")} 
                    bgcolor="--color-done2"
                />
            </div>
        </div>
    )
}

export {AboutSkills}