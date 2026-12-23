import { Loading } from "../../common/loading/Loading"
import { Navigate , useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { getTeacherDetails } from "../../../services/api/get-data/GetTeacherDetails"
import { TeacherDetailHeader } from "./header/TeacherDetailHeader"
import { TeacherDetailCourses } from "./courses/TeacherDetailCourses"

const TeacherDetail = () => {

    const {id} = useParams()

    const params = {
        TeacherId: id ? id : undefined,
    }

    const {data , isPending , isError} = useQuery({
        queryKey:["teacherDetails" , params],
        queryFn: () => getTeacherDetails(params),
        retry: false,
    })

    if (isPending) return (
        <Loading />
    )

    if (isError || !data?.teacherId) return <Navigate to="/not-found" replace />

    const teacherInfo = {
        teacherId: data.teacherId,
        fullName: data.fullName,
        pictureAddress: data.pictureAddress,
        courseCounts: data.courses?.length,
        linkedin: data.linkdinProfileLink,
    }

    return (
        <div>

            {/* header */}
            <TeacherDetailHeader teacherInfo={teacherInfo}/>

            {/* courses */}
            <TeacherDetailCourses teacherId={id}/>
        </div>
    )
}

export {TeacherDetail}