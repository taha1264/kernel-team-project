import levelIcon from "../../../../../../assets/icons/courses/filter/layers-01-stroke-rounded 2.svg"
import { useDispatch } from "react-redux"
import { setLevelValue } from "../../../../../../hooks/redux/CourseFilterSlice"

const NewsLevelFilter = () => {

    const dispatch = useDispatch()

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseLevel" className="flex items-center gap-2">
                <img src={levelIcon} className="md:w-[11%] w-[5%]" />
                سطح آموزشی
            </label>
            <select 
                name="level" 
                id="courseLevel" 
                onChange={(e) => dispatch(setLevelValue(e.target.value))}
                className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> انتخاب کنید </option>
                <option value="4549b4db-5dbe-438e-9761-23cce1422030"> پروژه محور </option>
                <option value="c797ced9-d9b7-4f73-997c-f159f04c9aa8"> متوسط </option>
                <option value="3165e1d9-f49a-49d1-910b-324cab9a33d1"> دشوار </option>
                <option value="a17a1f11-e345-46a6-993b-bdea5d86570b"> Legend </option>
            </select>
        </div>
    )
}

export {NewsLevelFilter}