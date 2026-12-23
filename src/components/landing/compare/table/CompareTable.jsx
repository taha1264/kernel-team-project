import { Fragment } from "react"
import { useTranslation } from "react-i18next"
import { CompareTechnologies } from "../technologies/CompareTechnologies"

const CompareTable = ({items , canAdd , gridStyle}) => {

    const { t , i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const formatDate = (date) => {
        if (!date) return "-"

        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US" , {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    const formatNumber = (number) => {
        return Number(number ?? 0).toLocaleString(isFa ? "fa-IR" : "en-US")
    }

    const rows = [
        { label: t("compare.rows.teacher") , getValue: (course) => course?.teacherName },
        { label: t("compare.rows.price") , getValue: (course) => `${formatNumber(course?.cost)} ${t("coursePackage.currency")}` },
        { label: t("compare.rows.level") , getValue: (course) => course?.courseLevelName },
        { label: t("compare.rows.status") , getValue: (course) => course?.courseStatusName },
        { label: t("compare.rows.capacity") , getValue: (course) => formatNumber(course?.capacity) },
        { label: t("compare.rows.students") , getValue: (course) => formatNumber(course?.studentCount) },
        { label: t("compare.rows.rate") , getValue: (course) => formatNumber(course?.currentRate) },
        { label: t("compare.rows.like") , getValue: (course) => formatNumber(course?.likeCount) },
        { label: t("compare.rows.dislike") , getValue: (course) => formatNumber(course?.dissLikeCount) },
        { label: t("compare.rows.start") , getValue: (course) => formatDate(course?.startTime) },
        { label: t("compare.rows.end") , getValue: (course) => formatDate(course?.endTime) },
        { label: t("compare.rows.technologies") , getValue: (course) => <CompareTechnologies course={course} /> },
    ]

    return (
        <section className="flex flex-col">
            <h3 className="px-4 py-4 text-lg font-bold border-t border-gray-200 dark:border-gray-700">{t("compare.specs")}</h3>

            {rows.map((row) => (
                <Fragment key={row.label}>
                    <div className="px-4 pt-4 text-sm text-(--color-body) border-t border-gray-200 dark:border-gray-700">{row.label}</div>

                    <div className="grid pb-4" style={gridStyle}>
                        {items.map(({id , course , isPending}) => (
                            <div key={id} className="px-4 pt-2 text-center">
                                {isPending || !course ? "-" : (row.getValue(course) || "-")}
                            </div>
                        ))}

                        {canAdd && <div />}
                    </div>
                </Fragment>
            ))}
        </section>
    )
}

export {CompareTable}