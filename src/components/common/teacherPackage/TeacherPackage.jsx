import { useNavigate } from "react-router-dom"
import defaultTeacher from "../../../assets/pictures/teacher/Rectangle-5122-1 1.png"
import { useTranslation } from "react-i18next"

const TeacherPackage = ({teacherInfo}) => {

    const {teacherId , pictureAddress , fullName , license , courseCounts} = teacherInfo

    const { t } = useTranslation()

    const navigate = useNavigate()

    const navigateToDetail = () => {
        navigate(`/teachers/${teacherId}`)
    }

    return (
        <div 
            onClick={navigateToDetail}
            className="w-full flex flex-col gap-1 cursor-pointer"
        >

            <div className="relative w-full aspect-square">

                <div className="absolute bottom-0 right-0 w-[70%] h-[78%] bg-(--color-Box) rounded-3xl"></div>
                <div className="absolute bottom-0 right-0 w-full h-[60%] bg-(--color-Box) rounded-3xl"></div>

                <img 
                    src={pictureAddress ? pictureAddress : defaultTeacher} 
                    className="relative w-full h-full object-cover object-bottom rounded-b-3xl"
                />
            </div>

            <h2 className="mt-3 text-2xl font-[iranYekanBold] truncate w-full">
                {t(`teacherNames.${teacherId}` , {defaultValue: fullName})}
            </h2>

            {license && 
                <span className="text-lg truncate w-full">
                    {license}
                </span>
            }

            <span className="text-lg">
                {t("teacherPackage.courseCount" , {count: courseCounts})}
            </span>
        </div>
    )
}

export {TeacherPackage}