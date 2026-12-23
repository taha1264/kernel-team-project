import { useQuery } from "@tanstack/react-query"
import teachersIcon from "../../../../../../assets/icons/courses/teacher-stroke-rounded 1.svg"
import { getAllTeachers } from "../../../../../../services/api/get-data/GetAllTeachers"
import { CoursesFilterOption } from "../common/CoursesFilterOption"
import { useTranslation } from "react-i18next"

const CourseTeacherFilter = ({handleTeacherValue}) => {

    const { t } = useTranslation()

    const coursesTeachersList = useQuery({
        queryFn: getAllTeachers,
        queryKey: ["coursesTeacher"],
    })

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={teachersIcon} className="md:w-[11%] w-[5%]" />
                {t("courses.filter.teachers")}
            </label>

            {coursesTeachersList.isPending ? 
                <div className="w-6 h-6 rounded-full border-b-2 animate-spin"></div> :
                coursesTeachersList.isError ?
                <div className="text-(--color-danger)">
                    {t("courses.errors.teachers")} {coursesTeachersList.error?.message}
                </div> :

                <select
                    name="teacher" 
                    id="courseTeachers" 
                    onChange={(e) => handleTeacherValue(e.target.value)}
                    className="
                        bg-(--color-squareFooter) 
                        dark:bg-(--color-squareFooter2) 
                        w-full md:h-12 h-8 
                        rounded-2xl indent-5
                        mt-2 dark:text-(--bg-NightMode)
                        md:text-[15px] text-[12px]"
                >
                    <option value="" className="text-(--color-body)"> {t("courses.filter.select")} </option>
                    {coursesTeachersList?.data?.map((item) => (
                        <CoursesFilterOption 
                            key={item?.teacherId} 
                            value={item?.teacherId} 
                            title={t(`teacherNames.${item?.teacherId}` , {defaultValue: item?.fullName})}
                        />
                    ))}
                </select>
            }
        </div>
    )
}

export {CourseTeacherFilter}