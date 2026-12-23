import { Link } from "react-router-dom"
import teacherIcon from "../../../../assets/pictures/home/teacher-svgrepo-com.svg"
import { useTranslation } from "react-i18next"

const MastersPackage = ({mastersInfo , medal , style}) => {

    const { t } = useTranslation()

    return (
        <div className={`w-70 h-60 border-4 border-[#E4E4E4] rounded-4xl flex flex-col items-center ${style}`}>

            {/* picture */}
            <img 
                src={
                    mastersInfo?.pictureAddress == null ? 
                    teacherIcon : 
                    mastersInfo?.pictureAddress == "" ? 
                    teacherIcon :
                    mastersInfo?.pictureAddress
                } 
                className="w-15 h-15 rounded-full bg-[#787878] -mt-7.5 overflow-hidden" 
            />

            {/* name */}
            <h1 className="mt-2 text-lg w-[90%] text-center text truncate">
                {t(`teacherNames.${mastersInfo?.teacherId}` , {defaultValue: mastersInfo?.fullName})}
            </h1>

            {/* license */}
            <span className="mt-1 text-sm w-[90%] text-[#787878] text-center text truncate">
                {mastersInfo?.license}
            </span>

            {/* rate */}
            <div className="mt-5 text-2xl font-semibold flex justify-center truncate">
                {t("mastersPackage.coursesCount")} {mastersInfo?.courseCounts}
            </div>

            <span className="mt-1 text-[10px] w-[90%] h-8 text-[#787878] text-center text-wrap truncate">
                {mastersInfo?.description}
            </span>

            <Link 
                to={`/teachers/${mastersInfo?.teacherId}`}
                className="
                    w-[90%] h-7 mt-2.5 
                    flex justify-center items-center 
                    bg-[#3772FF] hover:bg-[#0651ff] 
                    transition-colors text-white 
                    rounded-4xl text-sm
                "
            >
                {t("mastersPackage.teacherPage")}
            </Link>
        </div>
    )
}

export {MastersPackage}