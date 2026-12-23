import catIcon from "../../../../../../assets/icons/courses/filter/cells-stroke-rounded 1.svg"
import { useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setEventCategory } from "../../../../../../hooks/redux/EventFilterSlice"
import { useQuery } from "@tanstack/react-query"
import { getEvents } from "../../../../../../services/api/get-data/GetEvents"
import { useTranslation } from "react-i18next"
import { getTypeLabel } from "../../../../../common/eventsPackage/eventHelpers"

const EventsCategoryFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const categoryValue = useSelector((state) => state.eventFilter.categoryValue)

    const events = useQuery({
        queryFn: getEvents,
        queryKey: ["events"]
    })

    const categories = useMemo(() => {
        const list = Array.isArray(events.data) ? events.data : []

        return [...new Set(
            list
                .filter((event) => event?.isPublished && event?.typeName)
                .map((event) => event.typeName)
        )]
    }, [events.data])

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseCategory" className="flex items-center gap-2">
                <img src={catIcon} className="md:w-[11%] w-[5%]" />
                {t("news.filter.category")}
            </label>

            {events.isPending ? 
            <div className="w-6 h-6 rounded-full border-b-2 animate-spin"></div> :
            events.isError ?
            <div className="text-(--color-danger)">{t("news.errors.category")} {events.error?.message}</div> :

            <select 
                name="category" 
                id="courseCategory" 
                value={categoryValue}
                onChange={(e) => dispatch(setEventCategory(e.target.value))}
                className="
                    bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                    w-full md:h-12 h-8 
                    rounded-2xl indent-5 mt-2 
                    md:text-[15px] text-[12px]
                "
            >
                <option value="" className="text-(--color-body)"> {t("news.filter.select")} </option>
                {categories.map((typeName) => ( 
                    <option key={typeName} value={typeName}> {getTypeLabel(t, typeName)} </option>
                ))}
            </select>}
        </div>
    )
}

export {EventsCategoryFilter}