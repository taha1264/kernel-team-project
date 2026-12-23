import rowWarpIcon from "../../../../../assets/icons/courses/view-grid-svgrepo-com.svg"
import colIcon from "../../../../../assets/icons/courses/view-rows-line-svgrepo-comLight.svg"
import rowWarpActiveIcon from "../../../../../assets/icons/courses/view-grid-svgrepo-comActive.svg"
import colActiveIcon from "../../../../../assets/icons/courses/view-rows-line-svgrepo-comActive.svg"
import cancelIcon from "../../../../../assets/icons/courses/cancel-01-stroke-rounded 1.svg"
import searchIconLight from "../../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import { EventsSortRadio } from "./sortRadios/EventsSortRadio"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setEventSort, setEventSearch } from "../../../../../hooks/redux/EventFilterSlice"
import { useTranslation } from "react-i18next"

const EventsSort = ({coursesStyleType , setCoursesStyleType}) => {

    const { t } = useTranslation()

    const [searchIsActive, setSearchIsActive] = useState(false)

    const dispatch = useDispatch()

    const { sortType: radioSelected, searchValue } = useSelector((state) => state.eventFilter)

    const setRadioSelected = (value) => dispatch(setEventSort(value))

    return (
        <div className="w-max h-fit md:flex max-md:[&>*:not(.keep-visible)]:hidden justify-center items-center gap-5">
            
            {/* style */}
            <div className="w-18 h-fit lg:flex hidden items-center justify-center gap-2">
                
                {/* row-warp */}
                <div 
                    onClick={() => setCoursesStyleType(false)}
                    className="w-5 h-5 cursor-pointer"
                >
                    <img src={!coursesStyleType ? rowWarpActiveIcon : rowWarpIcon} className="w-full" />
                </div>

                {/* col */}
                <div 
                    onClick={() => setCoursesStyleType(true)}
                    className="w-7 h-8 cursor-pointer"
                >
                    <img src={coursesStyleType ? colActiveIcon : colIcon} className="h-full" />
                </div>
            </div>

            <span className="w-0.5 h-6 bg-(--color-body) lg:block hidden"></span>

            {/* radio */}
            <div className="flex justify-center items-center gap-2">

                <span className="text-(--color-body)">{t("news.sort.order")}</span>

                <EventsSortRadio 
                    id={"courseSort1"} 
                    value={"beginDate"} 
                    label={t("events.sort.nearest")}
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />

                <EventsSortRadio 
                    id={"courseSort2"} 
                    value={"cost"} 
                    label={t("events.sort.cheapest")} 
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />

                <EventsSortRadio 
                    id={"courseSort3"} 
                    value={"capacity"} 
                    label={t("events.sort.capacity")} 
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />
            </div>

            <span className="w-0.5 h-6 bg-(--color-body)"></span>

            {/* delete sort */}
            {radioSelected && <button 
                onClick={() => setRadioSelected("")}
                className="
                    flex justify-center items-center gap-2
                    text-(--color-danger) border border-(--color-danger)
                    px-3 py-1 rounded-4xl text-[15px] cursor-pointer
                "
            >
                <img src={cancelIcon} className="h-[70%]"/>
                {t("news.sort.clear")}
            </button>}

            {/* search */}
            <div className="keep-visible md:hidden flex items-center w-fit h-8 rounded-lg -mt-2">
                <input 
                    type="search" 
                    name="searchQuery" 
                    id="searchBoxMobile" 
                    value={searchValue}
                    onChange={(e) => dispatch(setEventSearch(e.target.value))}
                    placeholder={t("news.sort.searchPlaceholder")}
                    className={`
                        bg-(--color-background2) dark:bg-(--color-squareFooter2) transition-all
                        ${searchIsActive ? "w-full" : "w-0"} md:h-12 h-full rounded-s-lg indent-5 md:text-[15px] text-[12px]
                    `}
                />
                <img 
                    onClick={() => setSearchIsActive(!searchIsActive)}
                    src={searchIconLight} 
                    className={`h-full px-0.5 py-1 ${searchIsActive ? "shadow-[-2px_0_1px_#efefef]" : "shadow-none"} rounded-e-lg cursor-pointer`}
                />
            </div>
        </div>
    )
}

export {EventsSort}