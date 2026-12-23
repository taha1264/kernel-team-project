import sortIcon from "../../../../../../assets/icons/courses/filter/sorting-03-stroke-rounded 2.svg"
import { useTranslation } from "react-i18next"

const CourseSortFilter = ({handleSortValue}) => {

    const { t } = useTranslation()

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm md:hidden block">
            <label htmlFor="courseSort" className="flex items-center gap-2">
                <img src={sortIcon} className="md:w-[11%] w-[5%]" />
                {t("courses.sort.order")}
            </label>
            <select 
                name="sort" 
                id="courseSort" 
                onChange={(e) => handleSortValue(e.target.value)}
                className="bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) w-full md:h-12 h-8 rounded-2xl indent-5 mt-2 md:text-[15px] text-[12px]"
            >
                <option value="" className="text-(--color-body)"> {t("courses.filter.select")} </option>
                <option value="likeCount"> {t("courses.sort.mostLiked")} </option>
                <option value="courseRate"> {t("courses.sort.topRated")} </option>
                <option value="currentRegistrants"> {t("courses.sort.mostPopular")} </option>
            </select>
        </div>
    )
}

export {CourseSortFilter}