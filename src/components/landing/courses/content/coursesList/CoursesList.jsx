import { Fragment, useEffect, useMemo, useRef, useState } from "react"
import { CardsLoading } from "../../../../common/loading/Loading"
import { CoursePackage } from "../../../../common/coursePackage/CoursePackage"
import { useQuery } from "@tanstack/react-query"
import { getCoursesList } from "../../../../../services/api/get-data/CoursesList"
import toast from "react-hot-toast"
import { useDispatch, useSelector } from "react-redux"
import { setTotalPages } from "../../../../../hooks/redux/PaginationSlice"
import { useTranslation } from "react-i18next"
import { useCardsReveal } from "../../../../../hooks/gsap/useCardsReveal"
// import { setCoursesData } from "../../../../../hooks/redux/CourseSlice"

const CoursesList = ({coursesStyleType}) => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const [RowsOfPage] = useState(9)

    const pageNumber = useSelector((state) => state.pagination.pageNumber)

    const courseFilter = useSelector((state) => state.courseFilter)

    const courseSort = useSelector((state) => state.courseSort?.sortType)

    const params = {
        RowsOfPage : RowsOfPage? RowsOfPage : undefined,
        // SortingCol : SortingCol? SortingCol : undefined,
        // SortType : courseSort? courseSort: undefined,
        // Query : courseFilter.searchValue? courseFilter.searchValue: undefined,
        CostDown : courseFilter?.minPrice? courseFilter?.minPrice: undefined,
        CostUp : courseFilter?.maxPrice? courseFilter?.maxPrice: undefined,
        // TechCount : TechCount? TechCount: undefined,
        ListTech : courseFilter?.categoryValue? courseFilter?.categoryValue: undefined,
        courseLevelId : courseFilter?.levelValue? courseFilter?.levelValue: undefined,
        // CourseTypeId : CourseTypeId? CourseTypeId: undefined,
        StartDate : courseFilter?.fromDate? courseFilter?.fromDate: undefined,
        EndDate : courseFilter?.toDate? courseFilter?.toDate: undefined,
        TeacherId : courseFilter?.teacherValue? courseFilter?.teacherValue: undefined,
        PageNumber : pageNumber? pageNumber: undefined,
    }

    const {data , isPending , isError , error , isSuccess} = useQuery({
        queryKey:["coursesList" , params],
        queryFn: () => getCoursesList(params),
    })

    useEffect(() => {
        if (isError) return toast.error(t("courses.errors.generic"))
        console.log(data , isPending , isError , courseFilter?.categoryValue)
    }, [isPending , isError , data , courseFilter , t])
    

    useEffect(() => {
        dispatch(setTotalPages(Math.ceil(data?.totalCount / RowsOfPage)))
    }, [pageNumber , RowsOfPage , data , dispatch])


    const handleSort = useMemo(() => {
        const list = data?.courseFilterDtos ?? []

        if (courseSort === "") return list

        return [...list].sort((courseA , courseB) => {
            if (courseSort === "courseRate") {
                return courseB.courseRate?.avg - courseA.courseRate?.avg
            }
            else if (courseSort !== "") {
                return courseB[courseSort] - courseA[courseSort]
            }
        })
    }, [data?.courseFilterDtos , courseSort])

    const searchedCourses = handleSort?.filter((courses) => 
        courses.title?.toLowerCase().includes(courseFilter.searchValue?.toLowerCase())
    )

    
    const listRef = useRef(null)
    const revealKey = isSuccess
        ? `${coursesStyleType ? "rows" : "grid"}:${searchedCourses?.map((course) => course.courseId).join(",")}`
        : ""

    useCardsReveal(listRef, revealKey)

    return (
        <Fragment>
            {isPending ? <CardsLoading count={9} /> :
            isError ?
                <div className="text-(--color-danger) text-xl text-center my-10">{t("courses.errors.list")} {error?.message}</div> :

            <div
                ref={listRef}
                className={`
                    w-full h-max my-6 
                    flex ${coursesStyleType ? "flex-col" : "flex-row"}
                    flex-wrap gap-5 
                    justify-center items-center
                `}
            >
                {isSuccess && searchedCourses?.map((course) => (
                    <CoursePackage key={course.courseId} courseDetail={course} coursesStyleType={coursesStyleType}/>
                ))}
            </div>}
        </Fragment>
    )
}

export {CoursesList}