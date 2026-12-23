import heroPicture from "../../../../assets/pictures/teacher/Group-9713 1.png"
import titleLine from "../../../../assets/icons/teacher/line-6.svg"
import { useTranslation } from "react-i18next"

const TeachersHeader = () => {

    const { t, i18n } = useTranslation()

    return (
        <div 
            className="w-[90%] mx-auto my-17 flex md:flex-row flex-col items-center justify-center gap-10" 
            dir={i18n.dir()}
        >

            <div className="md:w-[35%] flex flex-col gap-6 md:items-start items-center md:text-start text-center">

                <div className="relative w-fit">
                    <h1 className="md:text-4xl text-3xl font-[iranYekanBold] m-4">
                        {t("teachers.header.title")}
                    </h1>
                    <img src={titleLine} className="absolute -bottom-4 start-0 w-[70%]" />
                </div>

                <span className="text-(--color-body) md:text-base text-sm leading-8">
                    {t("teachers.header.subtitle")}
                </span>
            </div>

            <img src={heroPicture} className="md:w-[40%] w-[85%]" />
        </div>
    )
}

export {TeachersHeader}