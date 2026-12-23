import { useState } from "react"
import { useDispatch } from "react-redux"
import { CourseDateFilter } from "../../../../landing/courses/content/filter/date/CourseDateFilter"
import { CoursePriceFilter } from "../../../../landing/courses/content/filter/price/CoursePriceFilter"
import { CourseSearchFilter } from "../../../../landing/courses/content/filter/search/CourseSearchFilter"
import { CourseTeacherFilter } from "../../../../landing/courses/content/filter/teacher/CourseTeacherFilter"
import { setFromDate, setMaxPrice, setMinPrice, setSearchValue, setTeacherValue, setToDate } from "../../../../../hooks/redux/PanelDashboardSlice"
import { useTranslation } from "react-i18next"

const PanelDashboardCoursesFilter = () => {

    const { t, i18n } = useTranslation()


    const [isOpen, setIsOpen] = useState(false)

    const dispatch = useDispatch()

    // search
    const handleSearchValue = (value) => {
        dispatch(setSearchValue(value))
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

    return (
        <div className="w-full">

            {/* filter button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden px-6 py-1.5 mb-3 rounded-4xl bg-(--color-primary) text-white cursor-pointer" dir={i18n.dir()}
            >
                {t("PanelDashboardCoursesFilter.text1")}
            </button>

            <div 
                className={`
                    ${isOpen ? "flex" : "hidden"} lg:flex 
                    flex-col lg:flex-row lg:items-center lg:justify-between 
                    gap-4 lg:gap-2 w-full
                `}
            >
                <div className="w-full lg:w-80">
                    <CourseSearchFilter handleSearchValue={handleSearchValue}/>
                </div>

                <div className="w-full lg:w-80">
                    <CourseDateFilter handleStartDateValue={handleStartDateValue} handleEndDateValue={handleEndDateValue} />
                </div>

                <div className="w-full lg:w-80">
                    <CourseTeacherFilter handleTeacherValue={handleTeacherValue}/>
                </div>

                <div className="w-full lg:w-80">
                    <CoursePriceFilter handleMinPriceValue={handleMinPriceValue} handleMaxPriceValue={handleMaxPriceValue}/>
                </div>
            </div>
        </div>
    )
}

export {PanelDashboardCoursesFilter}