import DatePicker from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import dateIcon from "../../../../assets/icons/courses/calendar-03-stroke-rounded 1.svg"

const PanelDateFilter = ({label, handleDateValue}) => {
    const DatePickerComponent = DatePicker.default
    return (
        <div className="w-full">
            <label htmlFor="panelDateBox" className="flex items-center gap-2">
                <img src={dateIcon} className="w-5" />
                {label}
            </label>

            <div className="mt-2">
                <DatePickerComponent
                    id="panelDateBox"
                    range
                    calendar={persian}
                    locale={persian_fa}
                    format="YYYY/MM/DD"
                    dateSeparator=" - "
                    onChange={(dates) => handleDateValue(dates)}
                    containerClassName="w-full"
                    inputClass="
                        bg-(--color-squareFooter) dark:bg-(--color-squareFooter2)
                        w-full h-12 rounded-2xl text-center text-[15px] text-(--color-heading)
                    "
                />
            </div>
        </div>
    )
}

export {PanelDateFilter}