import SliderImport from "multi-range-slider-react";
import priceIcon from "../../../../../../assets/icons/courses/filter/money-04-stroke-rounded 2.svg"
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const CoursePriceFilter = ({handleMinPriceValue , handleMaxPriceValue}) => {

    const { t, i18n } = useTranslation()

    const MultiRangeSlider = SliderImport.default ?? SliderImport

    const courseFilterPrice = useSelector((state) => state.courseFilter)

    const handlePrice = (e) => {
        handleMinPriceValue(e.minValue)
        handleMaxPriceValue(e.maxValue)
    }

    return (
        <div className="md:w-[90%] w-80 max-md:text-sm" dir="ltr">
            <label htmlFor="courseTeachers" className="flex items-center gap-2" dir={i18n.dir()}>
                <img src={priceIcon} className="md:w-[11%] w-[5%]" />
                {t("courses.filter.price")}
                {/* the slider is always LTR: min on the left, max on the right */}
                <div className="flex justify-between items-center min-w-2/3" dir="ltr">
                    <div className="flex gap-1" dir={i18n.dir()}>
                        <p className="text-(--color-body) dark:text-(--color-squareFooter2)"> {t("courses.filter.from")} </p>
                        {courseFilterPrice?.minPrice}
                    </div>
                    <div className="flex gap-1" dir={i18n.dir()}>
                        <p className="text-(--color-body) dark:text-(--color-squareFooter2)"> {t("courses.filter.to")} </p>
                        {courseFilterPrice?.maxPrice}
                    </div>
                </div>
            </label>
            <MultiRangeSlider
                min={0}
                max={10000000}
                step={10000}
                minValue={courseFilterPrice?.minPrice}
                maxValue={courseFilterPrice?.maxPrice}
                onInput={handlePrice}
                ruler={false}
                label={false}
                barInnerColor="#D9D9D9"
                thumbLeftColor="#3772FF"
                thumbRightColor="#3772FF"
                style={{
                    border: "none",
                    boxShadow: "none",
                    padding: "15px 10px"
                }}
            />
        </div>
    )
}

export {CoursePriceFilter}