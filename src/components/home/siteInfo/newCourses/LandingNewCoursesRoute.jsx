import { Link } from "react-router-dom"
import panelPic from "../../../../assets/pictures/home/Group 143.svg"
import arrowIcon from "../../../../assets/icons/home/arrow-up-left-01-stroke-rounded 2.svg"
import { useTranslation } from "react-i18next"

const LandingNewCoursesRoute = () => {

    const { t } = useTranslation()

    return (
        <div className="w-100 h-82 bg-[#3772FF] rounded-4xl text-white relative">

            <div className="w-[90%] mx-auto mt-5">
                <h1 className="text-xl font-bold">
                    {t("homeSiteInfo.newCourses.title")}
                </h1>

                <div className="w-[40%] h-fit text-wrap mt-5 text-sm">
                    {t("homeSiteInfo.newCourses.description")}
                </div>
            </div>

            <Link 
                to={"/courses"} 
                className="
                    w-10 h-10 rounded-full bg-white 
                    flex justify-center items-center 
                    absolute end-[4%] top-[4%]
                    hover:bg-[#eee] transition-colors
                "
            >
                <img src={arrowIcon} className="w-[55%] ltr:-scale-x-100"/>
            </Link>

            <img src={panelPic} className="absolute w-[65%] end-0 bottom-0"/>
        </div>
    )
}

export {LandingNewCoursesRoute}