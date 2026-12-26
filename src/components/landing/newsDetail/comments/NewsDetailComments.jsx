import { Loading } from "../../../common/loading/Loading"
import comment from "../../../../assets/icons/newsDetail/comment.svg"
import commentMore from "../../../../assets/icons/newsDetail/comment-more 1.svg"
// import avatar1 from "../../../../assets/icons/newsDetail/face-one.svg"
// import avatar2 from "../../../../assets/icons/newsDetail/face-tow.svg"
import { NewsCommentCard } from "./NewsCommentCard"
import { useEffect, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { Field, Formik , Form, ErrorMessage } from "formik"
import { useSelector } from "react-redux"
import { addNewsComment } from "../../../../services/api/post-data/AddComment"
import * as Yup from "yup"
import { getNewsComments } from "../../../../services/api/get-data/GetNews"
import { useTranslation } from "react-i18next"
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

export const NewsDetailComments = ({newsData}) => {

    const { t, i18n } = useTranslation()

    const profileInfo = useSelector((state) => state.profileInfo?.userInfo)

    const [showMore, setShowMore] = useState(false)

    const queryClient = useQueryClient()

    const params = {
        NewsId: newsData?.id
    }

    const newsComments = useQuery({
        queryFn: () => getNewsComments(params),
        queryKey: ["newsList" , params],
    })

    useEffect(() => {
        if (newsComments.isError) return toast.error(`${t("comments.genericError")} ${getErrorMessage(newsComments.error)}`)
        console.log(newsComments.data , newsComments.isPending , newsComments.isError )
    }, [newsComments])

    const createNewsComment = useMutation({
        mutationFn: addNewsComment,
        onSuccess: (res) => {
            if (res?.success === false) {
                toast.error(res?.message || t("comments.problem"))
                return
            }
            toast.success(res?.message || t("comments.awaitingApproval"))
            queryClient.invalidateQueries({
                
                queryKey:["newsList"]
            })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (createNewsComment.isPending) toast(t("comments.loading"))
    }, [createNewsComment])
    

    const validationSchema = Yup.object({
        title: Yup.string()
            .required(t("comments.validation.titleRequired"))
            .min(3 , t("comments.validation.titleMin"))
            .max(20 , t("comments.validation.titleMax")),
        describe: Yup.string()
            .required(t("comments.validation.bodyRequired"))
            .min(3 , t("comments.validation.bodyMin"))
            .max(80 , t("comments.validation.bodyMax")),
    })

    return (
        <section dir={i18n.dir()} className="flex flex-col w-full lg:w-165">
            <h2 className="text-3xl  py-3">{t("newsDetail.comments.title")}</h2>

            <div className="border-4 border-gray-200 rounded-3xl p-3 flex flex-col gap-6 transition-all">
                <button className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2">
                    <img src={comment} alt='' className='w-5 h-5'/>
                    {t("newsDetail.comments.yourComment")}
                </button>

                {newsComments?.isPending ? <Loading hero={false} lines={4} /> :
                <div className={`w-fit ${showMore ? "h-fit" : "max-h-150"} overflow-y-hidden transition-all flex flex-col gap-6`}>
                    {newsComments?.data?.map((comment) => (
                        <div key={comment.id} className="relative flex flex-col gap-4">
                            <NewsCommentCard {...comment} commentData={comment} newsId={newsData?.id} userId={profileInfo?.id}/>
                        </div>
                    ))}
                </div>}

                <button 
                    onClick={() => setShowMore(!showMore)}
                    className="w-full flex items-center justify-center gap-2 bg-gray-100 text-[#787878] text-sm rounded-full py-2"
                >
                    <img src={commentMore} alt='' className='w-5 h-5'/>
                    {showMore ? t("newsDetail.comments.showLess") : t("newsDetail.comments.showMore")}
                </button>

                {/* add comment */}
                <div className="w-full py-5 bg-gray-100 p-3 rounded-2xl shadow">
                    <Formik
                        initialValues={{
                            newsId: newsData?.id,
                            userIpAddress: "",
                            title: "",
                            describe: "",
                            userId: profileInfo?.id
                        }}
                        validationSchema={validationSchema}
                        onSubmit={(values, { resetForm }) => createNewsComment.mutate(values, {
                            onSuccess: (res) => {
                                if (res?.success !== false) resetForm()
                            },
                        })}
                    >
                        <Form className="flex flex-col gap-2">

                            {/* title */}
                            <Field 
                                name="title" 
                                placeholder={t("comments.titlePlaceholder")} 
                                className="w-1/2 h-8 text-[12px] bg-(--color-body3) p-2 rounded-2xl"
                            />
                            <ErrorMessage name="title" className='text-red-600' component={"span"}/>

                            {/* describe */}
                            <Field 
                                name="describe" 
                                placeholder={t("comments.bodyPlaceholder")}
                                className="w-full h-30 text-[12px] bg-(--color-body3) p-2 rounded-2xl resize-none"
                                as="textarea"
                            />
                            <ErrorMessage name="describe" className='text-red-600' component={"span"}/>

                            <button 
                                type="submit" 
                                className="
                                    py-2 px-4 w-fit rounded-2xl 
                                    bg-(--color-primary) hover:bg-(--color-PartCard) 
                                    text-white text-[14px] cursor-pointer
                                "
                            > 
                                {t("comments.submit")}
                            </button>
                        </Form>
                    </Formik>
                </div>
            </div>
        </section>
    )
}

export default NewsDetailComments