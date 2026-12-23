import instagramIcon from "../../../../../assets/icons/teacher/8.svg"
import linkedinIcon from "../../../../../assets/icons/teacher/LinkedIn Icon.svg"
import twitterIcon from "../../../../../assets/icons/teacher/Twitter Logo.svg"
import facebookIcon from "../../../../../assets/icons/teacher/facebook-logo 1.svg"
import teacherIcon from "../../../../../assets/pictures/home/teacher-svgrepo-com.svg"
import { useTranslation } from "react-i18next"

const TeacherInfoCard = ({teacherInfo}) => {

    const { t } = useTranslation()

    const {
        fullName , 
        teacherId ,
        pictureAddress , 
        courseCounts , 
        experience , 
        favoriteLanguage ,
        instagram ,
        linkedin ,
        twitter ,
        facebook
    } = teacherInfo

    const infoRows = [
        {title: t("teacherDetail.info.courseCount") , value: courseCounts},
        {title: t("teacherDetail.info.experience") , value: experience},
        {title: t("teacherDetail.info.favoriteLanguage") , value: favoriteLanguage},
    ]

    const socials = [
        {icon: linkedinIcon , link: linkedin , name: "linkedin" , size: "w-6"},
        {icon: twitterIcon , link: twitter , name: "twitter" , size: "w-6"},
        {icon: instagramIcon , link: instagram , name: "instagram" , size: "w-9"},
        {icon: facebookIcon , link: facebook , name: "facebook" , size: "w-6"},
    ]
    const activeSocials = socials.filter((item) => item.link)

    return (
        <div className="w-90 shrink-0 flex flex-col items-center gap-5 p-6 rounded-3xl shadow-lg bg-(--color-background) dark:bg-(--color-body2)">

            <img 
                src={pictureAddress ? pictureAddress : teacherIcon} 
                className="w-38 h-38 rounded-full object-cover"
            />


            <h2 className="text-base font-[iranYekanBold]">
                {t(`teacherNames.${teacherId}` , {defaultValue: fullName})}
            </h2>

            <div className="w-full flex flex-col">
                {infoRows.filter((row) => row.value != null).map((row) => (
                    <div 
                        key={row.title}
                        className="flex justify-between items-center py-4 text-sm border-b border-(--color-body3)"
                    >
                        <span className="font-[iranYekanBold]">
                            {row.title}
                        </span>
                        <span className="text-(--color-body)">
                            {row.value}
                        </span>
                    </div>
                ))}

                {activeSocials.length > 0 &&
                    <div className="flex justify-between items-center py-3 text-sm border-b border-(--color-body3)">
                        <span className="font-[iranYekanBold]">
                            {t("teacherDetail.info.socials")}
                        </span>

                        <div className="flex items-center gap-2">
                            {activeSocials.map((item) => (
                                <a 
                                    key={item.name}
                                    href={item.link}
                                    target="_blank"
                                    className="flex justify-center items-center"
                                >
                                    <img src={item.icon} className={item.size} />
                                </a>
                            ))}
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

export {TeacherInfoCard}