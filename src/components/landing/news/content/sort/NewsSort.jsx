import rowWarpIcon from "../../../../../assets/icons/courses/view-grid-svgrepo-com.svg"
import colIcon from "../../../../../assets/icons/courses/view-rows-line-svgrepo-comLight.svg"
import rowWarpActiveIcon from "../../../../../assets/icons/courses/view-grid-svgrepo-comActive.svg"
import colActiveIcon from "../../../../../assets/icons/courses/view-rows-line-svgrepo-comActive.svg"
import cancelIcon from "../../../../../assets/icons/courses/cancel-01-stroke-rounded 1.svg"
import searchIconLight from "../../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import { CoursesSortRadio } from "./sortRadios/CoursesSortRadio"
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { setSortType } from "../../../../../hooks/redux/CourseSortSlice"
import { setSearchValue } from "../../../../../hooks/redux/CourseFilterSlice"
import { useTranslation } from "react-i18next"

const NewsSort = ({coursesStyleType , setCoursesStyleType}) => {

    const { t } = useTranslation()

    const [radioSelected, setRadioSelected] = useState("")

    const [searchIsActive, setSearchIsActive] = useState(false)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(setSortType(radioSelected))
    }, [radioSelected , dispatch])
    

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

                <CoursesSortRadio 
                    id={"courseSort1"} 
                    value={"currentView"} 
                    label={t("news.sort.mostViewed")}
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />

                <CoursesSortRadio 
                    id={"courseSort2"} 
                    value={"currentLikeCount"} 
                    label={t("news.sort.mostLiked")} 
                    selected={radioSelected} 
                    setSelected={setRadioSelected}
                />

                <CoursesSortRadio 
                    id={"courseSort3"} 
                    value={"newsRate"} 
                    label={t("news.sort.topRated")} 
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
                    id="searchBox" 
                    onChange={(e) => dispatch(setSearchValue(e.target.value))}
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

export {NewsSort}