import { Loading } from "../../common/loading/Loading"
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Fragment, useEffect } from 'react'
import toast from 'react-hot-toast'
import CoursesDetailComments from './comments/CoursesDetailComments'
import CoursesDetailContent from './content/CoursesDetailContent'
import CoursesDetailHeader from './header/CoursesDetailHeader'
import { getCoursesFilterPage } from '../../../services/api/get-data/CoursesDetail'
import OtherCourses from './comments/OtherCourses'
import { CoursesList } from '../courses/content/coursesList/CoursesList'
import { useTranslation } from "react-i18next"

const CoursesDetail = () => {

    const { t } = useTranslation()

    const {id}= useParams()

    const params = {
    CourseId: id ? id : undefined,
}
    const {data , isPending , isError} = useQuery({
            queryKey:["coursesList" , params ],
            queryFn: () => getCoursesFilterPage(params),
    })

    useEffect(() => {
        if (isError) return toast.error(t("comments.genericError"))
        // console.log(data , isPending , isError)
    }, [isPending , isError , data , t])
    

return (
    <div className='max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 [&_*]:max-w-full'>
        
        {isPending ?
        <Loading /> :
        <Fragment>
            {/* header */}
            <CoursesDetailHeader coursesData={data}/>

            {/* content  */}
            <CoursesDetailContent coursesData={data}/>

            {/* comment */}
            <CoursesDetailComments coursesData={data}/>

            {/* OtherCourses */}
            <OtherCourses courses={CoursesList} />
        </Fragment>
        
        } 
    </div>
)
}

export  {CoursesDetail}