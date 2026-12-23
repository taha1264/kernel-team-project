import { CourseSearchFilter } from "./search/CourseSearchFilter"
import { CourseCategoryFilter } from "./category/CourseCategoryFilter"
import { CourseLevelFilter } from "./level/CourseLevelFilter";
import { CourseTeacherFilter } from "./teacher/CourseTeacherFilter";
import { CoursePriceFilter } from "./price/CoursePriceFilter"
import { CourseDateFilter } from "./date/CourseDateFilter"
import { CourseSortFilter } from "./sort/CourseSortFilter";
import { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import { setCategoryValue, setFromDate, setLevelValue, setMaxPrice, setMinPrice, setSearchValue, setTeacherValue, setToDate } from "../../../../../hooks/redux/CourseFilterSlice";
import { setSortType } from "../../../../../hooks/redux/CourseSortSlice";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";

const CoursesFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const [filterHumber, setFilterHumber] = useState(false)

    // search
    const handleSearchValue = (value) => {
        dispatch(setSearchValue(value))
    }

    // category
    const handleCategoryValue = (value) => {
        dispatch(setCategoryValue(value))
    }

    // level
    const handleLevelValue = (value) => {
        dispatch(setLevelValue(value))
    }

    // teacher
    const handleTeacherValue = (value) => {
        dispatch(setTeacherValue(value))
    }

    // price
    const handleMinPriceValue = (value) => {
        dispatch(setMinPrice(value))
    }
    const handleMaxPriceValue = (value) => {
        dispatch(setMaxPrice(value))
    }

    // date
    const handleStartDateValue = (value) => {
        dispatch(setFromDate(value))
    }
    const handleEndDateValue = (value) => {
        dispatch(setToDate(value))
    }

    // sort
    const handleSortValue = (value) => {
        dispatch(setSortType(value))
    }

    const filterMenu = (
        <div
            data-filter-panel
            className={`
                md:w-73 h-max md:py-5 py-1
                md:relative transition-all
                ${filterHumber ? "flex w-full h-fit fixed bottom-0 left-0" : "w-0 max-md:[&>*:not(.keep-visible)]:hidden"}
                md:flex flex-col items-center md:gap-5 gap-1
                md:bg-(--color-Footer) dark:bg-(--color-body) 
                bg-white shadow-[0_-5px_3px_#eee] dark:shadow-none
                md:rounded-4xl rounded-t-4xl 
            `}
        >

            {/* humberButton */}
            <div 
                onClick={() => setFilterHumber(!filterHumber)}
                className={`
                    md:hidden keep-visible 
                    ${filterHumber ? 
                        "bg-(--color-body3) w-10 h-1.5" : 
                        "absolute top-3 left-3 py-1.5 px-3 bg-(--color-primary)"
                    } 
                    text-sm text-white 
                    rounded-4xl cursor-pointer
                `}
            >
                {!filterHumber &&  t("courses.filter.toggle")}
            </div>

            {/* search */}
            <CourseSearchFilter handleSearchValue={handleSearchValue}/>

            {/* category */}
            <CourseCategoryFilter handleCategoryValue={handleCategoryValue}/>

            {/* level */}
            <CourseLevelFilter handleLevelValue={handleLevelValue}/>

            {/* teachers */}
            <CourseTeacherFilter handleTeacherValue={handleTeacherValue}/>

            {/* price */}
            <CoursePriceFilter handleMinPriceValue={handleMinPriceValue} handleMaxPriceValue={handleMaxPriceValue}/>

            {/* date */}
            <CourseDateFilter handleStartDateValue={handleStartDateValue} handleEndDateValue={handleEndDateValue}/>

            {/* filter */}
            <CourseSortFilter handleSortValue={handleSortValue}/>
        </div>
    )

    return (
        <Fragment>
            {!filterHumber && filterMenu}

            {filterHumber && createPortal(filterMenu , document.body)}
        </Fragment>
    )
}

export {CoursesFilter}