import { PeopleLoading } from "../../../common/loading/Loading"
import { useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { getAllTeachers } from "../../../../services/api/get-data/GetAllTeachers"
import { TeacherPackage } from "../../../common/teacherPackage/TeacherPackage"
import titleLine from "../../../../assets/icons/teacher/line-6.svg"
import { useTranslation } from "react-i18next"

const TeachersContent = () => {

    const { t, i18n } = useTranslation()

    const {data , isPending , isError} = useQuery({
        queryKey:["allTeachersList"],
        queryFn:getAllTeachers,
    })

    useEffect(() => {
        if (isError) toast.error(t("teachers.content.error"))
        console.log(data)
    }, [isError , data , t])

    return (
        <div className="w-[90%] mx-auto my-10 flex flex-col items-center gap-10" dir={i18n.dir()}>

            <div className="md:w-1/2 flex flex-col items-center gap-3 text-center">

                <div className="flex gap-3">
                    <img src={titleLine} className="w-58 mt-6 mx-10" />
                    <h2 className="text-4xl font-[iranYekanBold]">
                        {t("teachers.content.title")}
                    </h2>
                </div>

                <span className="text-(--color-body) text-xl leading-7">
                    {t("teachers.content.subtitle")}
                </span>
            </div>

            {isPending && <PeopleLoading count={8} />}

            <div className="w-full flex flex-wrap justify-center gap-x-8 gap-y-12">
                {data?.map((teacher) => (
                    <div key={teacher?.teacherId} className="xl:w-[22%] md:w-[30%] sm:w-[45%] w-[80%]">
                        <TeacherPackage teacherInfo={teacher}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export {TeachersContent}