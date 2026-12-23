import { TeacherInfoCard } from "./card/TeacherInfoCard"
import { useTranslation } from "react-i18next"

const TeacherDetailHeader = ({teacherInfo}) => {

    const { t, i18n } = useTranslation()

    const {biography} = teacherInfo

    const paragraphs = biography?.split("\n").filter(Boolean)

    return (
        <div className="w-[90%] mx-auto my-10 flex md:flex-row flex-col md:items-start items-center gap-16" dir={i18n.dir()}>

            <TeacherInfoCard teacherInfo={teacherInfo}/>

            <div className="flex-1 flex flex-col gap-6 mt-3">
                <h2 className="text-4xl font-[iranYekanBold]">
                    {t("teacherDetail.biography.title")}
                </h2>

                {paragraphs?.length > 0 ?
                    <div className="flex flex-col gap-6">
                        {paragraphs.map((text , index) => (
                            <p key={index} className="text-(--color-body) text-sm leading-7">
                                {text}
                            </p>
                        ))}
                    </div> :
                    <span className="text-(--color-body) text-xl">
                        {t("teacherDetail.biography.empty")}
                    </span>
                }
            </div>
        </div>
    )
}

export {TeacherDetailHeader}