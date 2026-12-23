import { SmallLoading } from "../../../common/loading/Loading"
import { useEffect, useState } from "react"
import replyIcon from "../../../../assets/icons/newsDetail/reply.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { ErrorMessage, Field, Form, Formik } from "formik"
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getCourseReplies } from "../../../../services/api/get-data/CoursesDetail"
import toast from "react-hot-toast"
import { Fragment } from "react"
import { RepliesCard } from "../../newsDetail/comments/RepliesCard"
import * as Yup from "yup"
import { addCourseReply } from "../../../../services/api/post-data/AddComment"
import { addCourseCommentDislike, addCourseCommentLike } from "../../../../services/api/post-data/CourseLikeDislike"
import { deleteCourseCommentLike } from "../../../../services/api/delete-data/DeleteCourseLike"
import { useTranslation } from "react-i18next"
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

const CommentCard = (props) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const handleDate = (date) => {
        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }

    const {
        id , 
        courseId,
        author , 
        pictureAddress, 
        insertDate, 
        title, 
        describe,
        isReply , 
        currentUserIsDissLike , 
        disslikeCount , 
        currentUserIsLike , 
        likeCount,
        isDashboard
    } = props;

    const [showReply, setShowReply] = useState(false)

    const queryClient = useQueryClient()

    const commentReplies = useQuery({
        queryFn: () => getCourseReplies(courseId , id),
        queryKey: ["coursesList" , courseId , id]
    })

    useEffect(() => {
        if (commentReplies.isError) return toast.error(`${t("comments.genericError")} ${getErrorMessage(commentReplies.error)}`)
        // console.log(commentReplies.data , commentReplies.isPending , commentReplies.isError )
    }, [commentReplies])

    
    // add reply
    const createCourseReply = useMutation({
        mutationFn: addCourseReply,
        onSuccess: () => {
            toast.success(t("comments.awaitingApproval")),
            queryClient.invalidateQueries({
                queryKey:["coursesList"]
            })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (createCourseReply.isPending) toast(t("comments.loading"))
    }, [createCourseReply])
    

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

    const handleReplySubmit = (values) => {
        const formData = new FormData()

        formData.append("CommentId" , id)
        formData.append("CourseId" , courseId)
        formData.append("Title" , values?.title)
        formData.append("Describe" , values?.describe)

        createCourseReply?.mutate(formData)
    }


    // like and dislike
    const commentLike = useMutation({
        mutationFn: (params) => addCourseCommentLike(params),
        onSuccess: () => {
            toast.success(t("comments.voteSaved")),
            queryClient.invalidateQueries({
                queryKey:["coursesList"]
            })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    }) 

    const deleteCommentLike = useMutation({
        mutationFn: (params) => deleteCourseCommentLike(params),
        onSuccess: () => {
            toast.success(t("comments.voteDeleted"))
            queryClient.invalidateQueries({ queryKey: ["coursesList"] })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (commentLike.isPending) toast(t("comments.loading"))
    }, [commentLike])

    const handleLike = () => {
        if (currentUserIsLike) {
            deleteCommentLike.mutate(id)
            // console.log("first")
        } else {
            commentLike.mutate(id)
        }
    }

    const commentDislike = useMutation({
        mutationFn: (params) => addCourseCommentDislike(params),
        onSuccess: () => {
            toast.success(t("comments.voteSaved")),
            queryClient.invalidateQueries({
                queryKey:["coursesList"]
            })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (commentDislike.isPending) toast(t("comments.loading"))
    }, [commentDislike])

    const handleDislike = () => {
        if (currentUserIsDissLike) {
            // deleteCommentLike.mutate(id)
        } else {
            commentDislike.mutate(id)
        }
    }

    return (
        <Fragment>
            <div className={`flex flex-col gap-2 ${isReply ? "ps-15" : ""}`}>

                <img src={!pictureAddress ? userIcon : pictureAddress} className="w-10 h-10 rounded-full bg-gray-300" />
                    <div className="flex flex-col">
                        <span className="text-sm">{author}</span>
                        <span className="text-xs text-[#787878]">{handleDate(insertDate)}</span>
                    </div>


                <h3 className="font-bold ps-18">{title}</h3>
                <p className="text-sm ps-18">{describe}</p>


                <div className={`flex ${showReply && "flex-col"} items-center gap-4 ps-18 text-xs`}>
                    {!isDashboard && <button 
                        onClick={() => setShowReply(!showReply)}
                        className="flex items-center gap-1 bg-[#D6E0FF] text-[#3772FF] px-3 py-1 rounded-full cursor-pointer"
                    >
                        <img src={replyIcon} alt="" className="w-4 h-4 bg-[#a7a7a7] rounded-2xl" />
                        {showReply ? t("comments.closeReply") : t("comments.reply")}
                    </button>}


                    <div className={`w-full ${showReply ? "block h-fit" : "hidden h-0"} py-5 bg-gray-100 p-3 rounded-2xl shadow transition-all`}>
                        <Formik
                            initialValues={{
                                title: "",
                                describe: "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={(values) => handleReplySubmit(values)}
                        >
                            <Form className="flex flex-col gap-2">

                                <Field 
                                    name="title" 
                                    placeholder={t("comments.titlePlaceholder")} 
                                    className="w-1/2 h-8 text-[12px] bg-(--color-body3) p-2 rounded-2xl"
                                />
                                <ErrorMessage name="title" className='text-red-600' component={"span"}/>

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

                    <div className="flex items-center gap-4">
                        {/* like */}
                        <span className='flex items-center gap-1'>
                            <img 
                                onClick={handleLike}
                                src={currentUserIsLike ? likeIconActive : likeIcon}
                                alt={t("comments.like")} 
                                className='w-5 h-5 cursor-pointer rounded-2xl'
                            />
                            {likeCount}
                        </span>

                        {/* dislike */}
                        <span className='flex items-center gap-1'>
                            <img 
                                onClick={handleDislike}
                                src={currentUserIsDissLike ? dislikeIconActive : dislikeIcon} 
                                alt={t("comments.dislike")} 
                                className='w-5 h-5 rounded-2xl cursor-pointer'
                            />
                            {disslikeCount}
                        </span>
                    </div>
                </div>
            </div>

            {/* replies */}
            {commentReplies?.data && 
                commentReplies.isPending ? 
                <SmallLoading size={40} /> : (
                <>
                <div className="absolute start-5 top-10 w-10 h-[calc(100%-9.5rem)] border-s-2 border-b-2 border-gray-300 rounded-es-2xl" />
                {commentReplies?.data && commentReplies?.data.map((replies) => (
                    <RepliesCard key={replies?.id} {...replies} isReply isCourse />
                ))}
                </>
            )}
        </Fragment>
        
    )
}

export  {CommentCard}