import { useQuery } from "@tanstack/react-query"
import levelIcon from "../../../../../../assets/icons/courses/filter/layers-01-stroke-rounded 2.svg"
import { getCoursesListLevel } from "../../../../../../services/api/get-data/CoursesList"
import { CoursesFilterOption } from "../common/CoursesFilterOption"
import { useTranslation } from "react-i18next"

const CourseLevelFilter = ({handleLevelValue}) => {

    const { t } = useTranslation()

    const coursesLevelList = useQuery({
        queryFn: getCoursesListLevel,
        queryKey: ["coursesLevel"],
    })

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseLevel" className="flex items-center gap-2">
                <img src={levelIcon} className="md:w-[11%] w-[5%]" />
                {t("courses.filter.level")}
            </label>

            {coursesLevelList.isPending ? 
            <div className="w-6 h-6 rounded-full border-b-2 animate-spin"></div> :
            coursesLevelList.isError ?
            <div className="text-(--color-danger)">{t("courses.errors.level")} {coursesLevelList.error?.message}</div> :

            <select 
                name="level" 
                id="courseLevel" 
                onChange={(e) => handleLevelValue(e.target.value)}
                className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> {t("courses.filter.select")} </option>
                {coursesLevelList?.data?.map((item) => (
                    <CoursesFilterOption key={item?.id} value={item?.id} title={item?.levelName}/>
                ))}
            </select>}
        </div>
    )
}

export {CourseLevelFilter}