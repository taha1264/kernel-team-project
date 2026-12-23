import courseIcon from "../../../../assets/icons/courses/course-svgrepo-com.svg"
import { useTranslation } from "react-i18next"

const CourseUpperPart = ({upperProps , coursesStyleType}) => {

    const { t } = useTranslation()

    const {
        picture , 
        category , 
        level , 
        courseLvlId ,
        isLive
    } = upperProps

    return (
        <div 
            className={`
                ${coursesStyleType ? "w-[60%] h-65" : "w-full h-55 "}
                flex justify-center items-center
                bg-(--color-boxCard) rounded-3xl 
                relative overflow-hidden 
                text-[12px] text-white text-center
                shadow-[inset_0_-20px_15px_#5454541A]
            `}
        >

            <img src={picture == "" ? courseIcon : picture} className="w-[90%]"/>

            <div 
                className="
                    h-fit w-fit transition-all
                    flex items-center justify-center gap-2 
                    absolute top-[-30%] right-[5%]
                    group-hover:top-[4%] duration-300
                "
            >
                {/* category */}
                <div 
                    className={`
                        px-2.5 py-1 truncate max-w-40
                        ${
                            courseLvlId == "a17a1f11-e345-46a6-993b-bdea5d86570b" ? 
                            `bg-(--color-PartCard2)` : 
                            `bg-(--color-PartCard)`
                        } 
                        rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
                    `}
                > 
                    {category} 
                </div>
                {/* level */}
                <div 
                    className={`
                        px-2.5 py-1 truncate max-w-30
                        ${
                            courseLvlId == "a17a1f11-e345-46a6-993b-bdea5d86570b" ? 
                            `bg-(--color-PartCard2)` : 
                            `bg-(--color-PartCard)`
                        } 
                        rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
                    `}
                > 
                    {level} 
                </div>
            </div>

            {isLive && <div 
                className="
                    h-fit w-fit px-2.5 py-0.5 
                    flex justify-center items-center gap-1
                    bg-(--color-liveBox) rounded-4xl 
                    shadow-[0_6px_3px_#6B6B6B1A] text-(--color-danger)
                    absolute bottom-3 right-3
                "
            >
                <div className="w-2 h-2 rounded-full bg-(--color-danger) animate-bounce"></div>
                {t("coursePackage.live")}
            </div>}
        </div>
    )
}

export {CourseUpperPart}