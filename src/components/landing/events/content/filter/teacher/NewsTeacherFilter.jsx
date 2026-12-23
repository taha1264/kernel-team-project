import teachersIcon from "../../../../../../assets/icons/courses/teacher-stroke-rounded 1.svg"
import { useDispatch } from "react-redux"
import { setTeacherValue } from "../../../../../../hooks/redux/CourseFilterSlice"

const NewsTeacherFilter = () => {

    const dispatch = useDispatch()

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={teachersIcon} className="md:w-[11%] w-[5%]" />
                اساتید
            </label>
            <select 
                name="teacher" 
                id="courseTeachers" 
                onChange={(e) => dispatch(setTeacherValue(e.target.value))}
                className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="1"> محمدرضا ساداتی </option>
                <option value="1"> محمد حسنی </option>
            </select>
        </div>
    )
}

export {NewsTeacherFilter}