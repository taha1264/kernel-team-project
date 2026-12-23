import catIcon from "../../../../../../assets/icons/courses/filter/cells-stroke-rounded 1.svg"
import { useDispatch } from "react-redux"
import { setCategoryValue } from "../../../../../../hooks/redux/CourseFilterSlice"
import { useQuery } from "@tanstack/react-query"
import { getNewsCategoryList } from "../../../../../../services/api/get-data/GetNews"
import { useTranslation } from "react-i18next"

const NewsCategoryFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const newsCategoryList = useQuery({
        queryFn: getNewsCategoryList,
        queryKey: ["newsCategoryList"]
    })

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseCategory" className="flex items-center gap-2">
                <img src={catIcon} className="md:w-[11%] w-[5%]" />
                {t("news.filter.category")}
            </label>

            {newsCategoryList.isPending ? 
            <div className="w-6 h-6 rounded-full border-b-2 animate-spin"></div> :
            newsCategoryList.isError ?
            <div className="text-(--color-danger)">{t("news.errors.category")} {newsCategoryList.error?.message}</div> :

            <select 
                name="category" 
                id="courseCategory" 
                onChange={(e) => dispatch(setCategoryValue(e.target.value))}
                className="
                    bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 
                    rounded-2xl indent-5 mt-2 
                    md:text-[15px] text-[12px]
                "
            >
                <option value="" className="text-(--color-body)"> {t("news.filter.select")} </option>
                {newsCategoryList?.data?.map((item) => ( 
                    <option key={item?.id} value={item?.id}> {item?.categoryName} </option>
                ))}
            </select>}
        </div>
    )
}

export {NewsCategoryFilter}