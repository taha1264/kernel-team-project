import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg"

const CompareHeader = ({items , canAdd , gridStyle , onAdd , onRemove}) => {

    const { t , i18n } = useTranslation()

    const navigate = useNavigate()

    const isFa = i18n.resolvedLanguage === "fa"

    return (
        <div className="grid" style={gridStyle}>
            {items.map(({id , course , isPending , isError}) => (
                <div
                    key={id}
                    className="p-4 flex flex-col items-center gap-3 text-center relative not-first:border-s border-gray-200 dark:border-gray-700"
                >
                    <button
                        type="button"
                        title={t("compare.remove")}
                        onClick={() => onRemove(id)}
                        className="
                            w-7 h-7 absolute top-3 start-3 z-10 cursor-pointer
                            flex items-center justify-center rounded-full
                            bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-200 hover:bg-(--color-danger) hover:text-white transition-colors
                        "
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>

                    {isPending ?
                        <div className="w-full flex flex-col items-center gap-3 animate-pulse">
                            <div className="w-32 h-32 rounded-2xl bg-gray-200 dark:bg-gray-700" />
                            <div className="w-3/4 h-4 rounded bg-gray-200 dark:bg-gray-700" />
                            <div className="w-1/2 h-4 rounded bg-gray-200 dark:bg-gray-700" />
                        </div> :

                    isError ?
                        <p className="py-10 text-sm text-(--color-danger)">{t("compare.error")}</p> :

                        <div
                            onClick={() => navigate(`/courses/${course?.courseId}`)}
                            className="w-full flex flex-col items-center gap-3 cursor-pointer"
                        >
                            <img
                                src={course?.imageAddress || defaultCourseImage}
                                onError={(e) => {
                                    e.currentTarget.onerror = null
                                    e.currentTarget.src = defaultCourseImage
                                }}
                                className="w-32 h-32 rounded-2xl object-cover"
                            />

                            <h2 className="text-base line-clamp-2 min-h-12">{course?.title}</h2>

                            <div className="flex items-center gap-1 text-sm">
                                <span className="text-yellow-500">★</span>
                                {Number(course?.currentRate ?? 0).toLocaleString(isFa ? "fa-IR" : "en-US")}
                            </div>

                            <div className="flex items-center gap-1">
                                <span className="text-lg">
                                    {Number(course?.cost ?? 0).toLocaleString(isFa ? "fa-IR" : "en-US")}
                                </span>
                                <span className="text-blue-600 text-sm font-bold">{t("coursePackage.currency")}</span>
                            </div>
                        </div>
                    }
                </div>
            ))}

            {canAdd && (
                <div className="p-4 min-h-64 flex items-center justify-center not-first:border-s border-gray-200 dark:border-gray-700">
                    <button
                        type="button"
                        onClick={onAdd}
                        className="
                            px-6 py-2 rounded-xl cursor-pointer
                            border-2 border-(--color-primary) text-(--color-primary)
                            hover:bg-(--color-primary) hover:text-white transition-colors
                        "
                    >
                        {t("compare.selectCourse")}
                    </button>
                </div>
            )}
        </div>
    )
}

export {CompareHeader}