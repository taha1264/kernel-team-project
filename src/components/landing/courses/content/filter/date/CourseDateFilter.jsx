import dateIcon from "../../../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import { useState } from "react"
import { Mask } from "react-persian-range-picker"
import { useTranslation } from "react-i18next"

const CourseDateFilter = ({handleStartDateValue , handleEndDateValue}) => {

    const { t } = useTranslation()

    // date
    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)

        handleStartDateValue(startDate)
        handleEndDateValue(endDate)

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={dateIcon} className="md:w-[11%] w-[5%]" />
                {t("courses.filter.date")}
            </label>
            <div className="flex md:flex-col flex-row items-center gap-2 max-w-full h-fit mt-1">
                <div className="flex gap-5 items-center">
                    {t("courses.filter.from")}
                    <Mask 
                        calendarType="jalali"
                        maskPlaceHolder={t("courses.filter.datePlaceholder")}
                        value={startDate}
                        onMaskChange={setStartDate}
                    />
                </div>

                <div className="flex gap-5 items-center">
                    {t("courses.filter.to")}
                    <Mask 
                        calendarType="jalali"
                        maskPlaceHolder={t("courses.filter.datePlaceholder")}
                        value={endDate}
                        onMaskChange={setEndDate}
                    />
                </div>
            </div>
        </div>
    )
}

export {CourseDateFilter}