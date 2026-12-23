import { CardsLoading } from "../../../common/loading/Loading"
import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { getCoursesList } from "../../../../services/api/get-data/CoursesList"
import { CoursePackage } from "../../../common/coursePackage/CoursePackage"
import titleLine from "../../../../assets/icons/teacher/line-6.svg"
import { useTranslation } from "react-i18next"

const TeacherDetailCourses = ({teacherId}) => {

    const { t, i18n } = useTranslation()

    const params = {
        TeacherId: teacherId ? teacherId : undefined,
        RowsOfPage: 8,
        PageNumber: 1,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["teacherCourses" , params],
        queryFn: () => getCoursesList(params),
    })

    useEffect(() => {
        if (isError) toast.error(t("teacherDetail.courses.error"))
        console.log(data)
    }, [isError , data , t])

    return (
        <div className="w-[95%] mx-auto my-16 flex flex-col items-center gap-12" dir={i18n.dir()}>

            <div className="relative w-fit">
                <h2 className="text-3xl font-[iranYekanBold]">
                    {t("teacherDetail.courses.title")}
                </h2>
                <img src={titleLine} className="absolute top-7 start-0 w-[70%]" />
            </div>

            {isPending && <CardsLoading count={3} />}

            <div className="w-full flex flex-wrap justify-center gap-6">
                {data?.courseFilterDtos?.map((course) => (
                    <CoursePackage key={course?.courseId} courseDetail={course}/>
                ))}
            </div>

            {!isPending && data?.courseFilterDtos?.length === 0 &&
                <span className="text-(--color-body)">
                    {t("teacherDetail.courses.empty")}
                </span>
            }
        </div>
    )
}

export {TeacherDetailCourses}