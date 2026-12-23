import dateIcon from "../../../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"
import { Mask } from "react-persian-range-picker"
import { useDispatch, useSelector } from "react-redux"
import { setEventFromDate, setEventToDate } from "../../../../../../hooks/redux/EventFilterSlice"
import { useTranslation } from "react-i18next"

const EventsDateFilter = () => {

    const { t } = useTranslation()

    const dispatch = useDispatch()

    const fromDate = useSelector((state) => state.eventFilter.fromDate)
    const toDate = useSelector((state) => state.eventFilter.toDate)

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm">
            <label htmlFor="courseTeachers" className="flex items-center gap-2">
                <img src={dateIcon} className="md:w-[11%] w-[5%]" />
                {t("news.filter.date")}
            </label>
            <div className="flex md:flex-col flex-row items-center gap-2 max-w-full h-fit mt-1">
                <div className="flex gap-5 items-center">
                    {t("news.filter.from")}
                    <Mask 
                        calendarType="jalali"
                        maskPlaceHolder={t("news.filter.datePlaceholder")}
                        value={fromDate}
                        allowClear
                        onMaskChange={(value) => dispatch(setEventFromDate(value ?? null))}
                        onClear={() => dispatch(setEventFromDate(null))}
                    />
                </div>

                <div className="flex gap-5 items-center">
                    {t("news.filter.to")}
                    <Mask 
                        calendarType="jalali"
                        maskPlaceHolder={t("news.filter.datePlaceholder")}
                        value={toDate}
                        allowClear
                        onMaskChange={(value) => dispatch(setEventToDate(value ?? null))}
                        onClear={() => dispatch(setEventToDate(null))}
                    />
                </div>
            </div>
        </div>
    )
}

export {EventsDateFilter}