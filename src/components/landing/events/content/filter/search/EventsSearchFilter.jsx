import searchIconLight from "../../../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import { useDispatch, useSelector } from "react-redux"
import { setEventSearch } from "../../../../../../hooks/redux/EventFilterSlice"
import { useTranslation } from "react-i18next"

const EventsSearchFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const searchValue = useSelector((state) => state.eventFilter.searchValue)


    return (
        <div className="md:w-[90%] w-80 max-md:text-sm max-md:mt-2">
            <label htmlFor="searchBox" className="flex items-center gap-2">
                <img src={searchIconLight} className="md:w-[11%] w-[5%]" />
                {t("news.filter.search1")}
            </label>
            <input 
                type="search" 
                name="searchQuery" 
                id="searchBox" 
                value={searchValue}
                onChange={(e) => dispatch(setEventSearch(e.target.value))}
                placeholder={t("news.filter.searchPlaceholder")}
                className="
                    bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]
                "
            />
        </div>
    )
}

export {EventsSearchFilter}