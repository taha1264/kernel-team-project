import { useDispatch, useSelector } from "react-redux"
import { setEventSort } from "../../../../../../hooks/redux/EventFilterSlice"
import sortIcon from "../../../../../../assets/icons/courses/filter/sorting-03-stroke-rounded 2.svg"
import { useTranslation } from "react-i18next"

const EventsSortFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const sortType = useSelector((state) => state.eventFilter.sortType)

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm md:hidden block">
            <label htmlFor="courseSort" className="flex items-center gap-2">
                <img src={sortIcon} className="md:w-[11%] w-[5%]" />
                {t("news.sort.order")}
            </label>
            <select 
                name="sort" 
                id="courseSort" 
                value={sortType}
                onChange={(e) => dispatch(setEventSort(e.target.value))}
                className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> {t("news.filter.select")} </option>
                <option value="beginDate"> {t("events.sort.nearest")} </option>
                <option value="cost"> {t("events.sort.cheapest")} </option>
                <option value="capacity"> {t("events.sort.capacity")} </option>
            </select>
        </div>
    )
}

export {EventsSortFilter}