import { Loading } from "../../../common/loading/Loading"
import { useEffect, useState } from "react"
import arrowIcon from "../../../../assets/icons/panel/dashboard/arrow-left-01-stroke-rounded 1.svg"
import { PanelCoursesPackage } from "../../common/coursesPackage/PanelCoursesPackage"
import { PanelDashboardCoursesFilter } from "./filter/PanelDashboardCoursesFilter"
import { useDispatch, useSelector } from "react-redux"
import toast from "react-hot-toast"
import { getCoursesList } from "../../../../services/api/get-data/CoursesList"
import { useQuery } from "@tanstack/react-query"
import { PanelDashboardPagination } from "./pagination/PanelDashboardPagination"
import { setTotalPages } from "../../../../hooks/redux/DashboardPaginationSlice"
import { useTranslation } from "react-i18next"

const PanelDashboardBottomPart = () => {

    const { t, i18n } = useTranslation()

    const [isFullScreen, setIsFullScreen] = useState(false)

    const dispatch = useDispatch()

    const [RowsOfPage] = useState(6)

    const pageNumber = useSelector((state) => state.dashboardPagination.pageNumber)

    const courseFilter = useSelector((state) => state.dashboardFilter)

    const params = {
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
        Query : courseFilter.searchValue? courseFilter?.searchValue: undefined,
        CostDown : courseFilter?.minPrice? courseFilter?.minPrice: undefined,
        CostUp : courseFilter?.maxPrice? courseFilter?.maxPrice: undefined,
        ListTech : courseFilter?.categoryValue? courseFilter?.categoryValue: undefined,
        courseLevelId : courseFilter?.levelValue? courseFilter?.levelValue: undefined,
        StartDate : courseFilter?.fromDate? courseFilter?.fromDate: undefined,
        EndDate : courseFilter?.toDate? courseFilter?.toDate: undefined,
        TeacherId : courseFilter?.teacherValue? courseFilter?.teacherValue: undefined,
        PageNumber : pageNumber? pageNumber: undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["dashboardCoursesList" , params],
        queryFn: () => getCoursesList(params),
    })

    useEffect(() => {
        if (isError) return toast.error(t("PanelDashboardBottom.toast.errorText1"))
    }, [isPending , isError , data , courseFilter])

    useEffect(() => {
        dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)))
    }, [pageNumber , RowsOfPage , data , dispatch])

    const searchedCourses = data?.courseFilterDtos?.filter((courses) => 
        courses.title?.toLowerCase().includes(courseFilter.searchValue?.toLowerCase())
    )

    return (
        <div 
            className={`
                dashboard-courses
                ${isFullScreen ? "absolute max-lg:z-60 min-h-full h-fit top-0 right-0 p-4 lg:p-10" : "p-4"}
                w-full transition-all shadow
                rounded-2xl bg-white dark:bg-gray-900
            `}
            dir={i18n.dir()}
        >
            
            <div 
                id="top-of-dashboard-courses-list"
                className={`
                    flex  items-center justify-between
                    ${isFullScreen ? "text-xl lg:text-3xl mb-5 lg:mb-8" : "text-lg"}
                `}
            >
                {t("PanelDashboardBottom.top.text1")}
                <div 
                    onClick={() => setIsFullScreen(!isFullScreen)}
                    className={`
                        dashboard-courses-see-more
                        text-[15px] 
                        cursor-pointer flex items-center
                        ${isFullScreen ? 
                        "border border-(--color-danger) text-(--color-danger) hover:bg-(--color-danger) hover:text-white rounded-4xl transition-colors px-4 py-2" :
                        "text-(--color-primary) "
                    }
                    `}
                >
                    {isFullScreen ? t("PanelDashboardBottom.top.text3") : t("PanelDashboardBottom.top.text2")}
                    {!isFullScreen && <img src={arrowIcon} className="h-5" />}
                </div>
            </div>

            {isFullScreen && <PanelDashboardCoursesFilter />}

            {/* list guide */}
            <div 
                className="
                    w-full h-13 px-4 
                    bg-(--color-background3) dark:bg-gray-500 
                    text-(--color-body) dark:text-(--color-body3)
                    rounded-2xl my-5 
                    hidden lg:flex items-center justify-between gap-2
                "
            >

                <div className="w-40">
                    {t("PanelDashboardBottom.list.text1")}
                </div>

                <div className="w-80">
                    {t("PanelDashboardBottom.list.text2")}
                </div>

                <div className="w-45">
                    {t("PanelDashboardBottom.list.text3")}
                </div>

                <div className="w-45">
                    {t("PanelDashboardBottom.list.text4")}
                </div>

                <div className="w-50">
                    {t("PanelDashboardBottom.list.text5")}
                </div>

                <div></div>
            </div>

            {/* list */}
            <div 
                className={`
                ${isFullScreen ? "h-fit" : "h-fit lg:max-h-93"}
                max-w-full
                rounded-2xl p-0 lg:p-4 mt-3 lg:mt-0
                flex flex-col items-center gap-0 lg:gap-2
            `}
            >
                {isPending ? 
                    <Loading /> : 
                isError ? 
                    <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit"> {t("PanelDashboardBottom.toast.errorText2")} </p> :
                searchedCourses?.map((item) => (
                    <PanelCoursesPackage key={item?.courseId} course={item}/>
                ))}
            </div>

            {isFullScreen && <PanelDashboardPagination />}
        </div>
    )
}

export {PanelDashboardBottomPart}