import { useEffect, useState } from "react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { getCoursesList } from "../../../../services/api/get-data/CoursesList"
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg"

const ROWS_OF_PAGE = 8

const CompareCourseSelect = ({showModal , selectedIds , onClose , onSelect}) => {

    const { t , i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const [page , setPage] = useState(1)
    const [search , setSearch] = useState("")
    const [debouncedSearch , setDebouncedSearch] = useState("")

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim())
            setPage(1)
        }, 400)

        return () => clearTimeout(timer)
    }, [search])

    useEffect(() => {
        if (!showModal) return

        const handleKey = (e) => e.key === "Escape" && onClose()
        window.addEventListener("keydown" , handleKey)

        return () => window.removeEventListener("keydown" , handleKey)
    }, [showModal , onClose])

    const params = {
        RowsOfPage: ROWS_OF_PAGE,
        PageNumber: page,
        Query: debouncedSearch || undefined,
    }

    const { data , isPending , isError , isFetching } = useQuery({
        queryKey: ["coursesList" , "compareSelect" , params],
        queryFn: () => getCoursesList(params),
        enabled: showModal,
        placeholderData: keepPreviousData,
    })

    const totalPages = Math.max(1 , Math.ceil((data?.totalCount ?? 0) / ROWS_OF_PAGE))

    const courses = (data?.courseFilterDtos ?? []).filter((course) =>
        course.title?.toLowerCase().includes(debouncedSearch.toLowerCase())
    )

    if (!showModal) return null

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 p-4 flex items-center justify-center bg-black/50"
        >
            <div
                dir={i18n.dir()}
                onClick={(e) => e.stopPropagation()}
                className="
                    w-full max-w-xl max-h-[85vh] p-5 flex flex-col gap-4
                    bg-white dark:bg-gray-900 rounded-3xl shadow-[0_0_30px_#777]
                "
            >
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">{t("compare.select.title")}</h3>

                    <button
                        type="button"
                        title={t("compare.select.close")}
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-200 cursor-pointer"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t("compare.select.search")}
                    className="w-full px-4 py-2 rounded-4xl border-2 border-gray-200 dark:border-gray-700 outline-none bg-transparent"
                />

                <div className={`flex-1 min-h-0 overflow-y-auto flex flex-col gap-3 transition-opacity ${isFetching ? "opacity-50" : ""}`}>
                    {isPending ?
                        Array.from({length: 4}).map((_ , index) => (
                            <div key={index} className="h-20 rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse" />
                        )) :

                    isError ?
                        <p className="py-10 text-center text-(--color-danger)">{t("compare.select.error")}</p> :

                    courses.length === 0 ?
                        <p className="py-10 text-center text-(--color-body)">{t("compare.select.noResults")}</p> :

                    courses.map((course) => {
                        const isAdded = selectedIds.includes(course.courseId)

                        return (
                            <div
                                key={course.courseId}
                                className="p-3 flex items-center gap-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700"
                            >
                                <img
                                    src={course.imageAddress || defaultCourseImage}
                                    onError={(e) => {
                                        e.currentTarget.onerror = null
                                        e.currentTarget.src = defaultCourseImage
                                    }}
                                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                                />

                                <div className="flex-1 min-w-0 flex flex-col gap-1">
                                    <h4 className="truncate">{course.title}</h4>
                                    <span className="text-xs text-(--color-body) truncate">
                                        {course.teacherName} · {Number(course.cost ?? 0).toLocaleString(isFa ? "fa-IR" : "en-US")} {t("coursePackage.currency")}
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    disabled={isAdded}
                                    onClick={() => onSelect(course.courseId)}
                                    className="
                                        px-4 py-1.5 rounded-4xl text-sm shrink-0 cursor-pointer
                                        bg-(--color-primary) text-white
                                        disabled:opacity-50 disabled:cursor-not-allowed
                                    "
                                >
                                    {isAdded ? t("compare.select.added") : t("compare.select.add")}
                                </button>
                            </div>
                        )
                    })}
                </div>

                <div className="flex items-center justify-between text-sm">
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => setPage((p) => p - 1)}
                        className="px-4 py-1.5 rounded-4xl border-2 border-gray-200 dark:border-gray-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {t("compare.select.prev")}
                    </button>

                    <span>{t("compare.select.page" , { page , total: totalPages })}</span>

                    <button
                        type="button"
                        disabled={page >= totalPages}
                        onClick={() => setPage((p) => p + 1)}
                        className="px-4 py-1.5 rounded-4xl border-2 border-gray-200 dark:border-gray-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {t("compare.select.next")}
                    </button>
                </div>
            </div>
        </div>
    )
}

export {CompareCourseSelect}