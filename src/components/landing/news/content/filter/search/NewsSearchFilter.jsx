import searchIconLight from "../../../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import { useDispatch } from "react-redux"
import { setSearchValue } from "../../../../../../hooks/redux/CourseFilterSlice"
import { useTranslation } from "react-i18next"

const NewsSearchFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm max-md:mt-2">
            <label htmlFor="searchBox" className="flex items-center gap-2">
                <img src={searchIconLight} className="md:w-[11%] w-[5%]" />
                {t("news.filter.search")}
            </label>
            <input 
                type="search" 
                name="searchQuery" 
                id="searchBox" 
                onChange={(e) => dispatch(setSearchValue(e.target.value))}
                placeholder={t("news.filter.searchPlaceholder")}
                className="
                    bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]
                "
            />
        </div>
    )
}

export {NewsSearchFilter}