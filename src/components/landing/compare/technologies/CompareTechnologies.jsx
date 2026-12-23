import { useTranslation } from "react-i18next"

const CompareTechnologies = ({course}) => {

    const { t } = useTranslation()

    const technologies = course?.technologyList ?? course?.courseTech

    const toName = (item) => typeof item === "object" && item !== null ? item.tech : item

    const techList = (
        Array.isArray(technologies) ?
            technologies.map(toName) :
            technologies?.split(",") ?? []
    )
        .map((item) => String(item ?? "").trim())
        .filter(Boolean)

    if (techList.length === 0) return <p className="text-sm">{t("compare.noTechnologies")}</p>

    return (
        <div className="flex flex-wrap justify-center gap-2">
            {techList.map((tech) => (
                <span key={tech} className="px-3 py-1 text-xs text-white rounded-full bg-(--color-PartCard)">
                    {tech}
                </span>
            ))}
        </div>
    )
}

export {CompareTechnologies}