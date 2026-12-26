import { SmallLoading } from "../../../common/loading/Loading"
// import likeIcon from "../../../../assets/icons/newsDetail/thumbs-up-stroke-rounded 2.svg"
// import dislikeIcon from "../../../../assets/icons/newsDetail/thumbs-down-stroke-rounded 1.svg"
import replyIcon from "../../../../assets/icons/newsDetail/reply.svg"
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { Fragment, useEffect, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import { RepliesCard } from "./RepliesCard"
import likeIcon from "../../../../assets/icons/newsDetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsDetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsDetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsDetail/dislike-svgrepo-comActive.svg"
import { addCommentLikeNews } from "../../../../services/api/post-data/AddNewsLike"
import { deleteCommentLikeNews } from "../../../../services/api/delete-data/DeleteNewsLike"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"
import { addNewsReply } from "../../../../services/api/post-data/AddComment"
import { getNewsReplies } from "../../../../services/api/get-data/GetNews"
import { useTranslation } from "react-i18next"
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

const NewsCommentCard = (props) => {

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
        user,
        inserDate, 
        title, 
        describe,
        isReply , 
        likeCount , 
        dissLikeCount , 
        currentUserIsDissLike , 
        currentUserIsLike,
        currentUserLikeId,
        newsId,
        userId,
        isDashboard
    } = props

    const params = {
        Id: id
    }

    const [showReply, setShowReply] = useState(false)

    const queryClient = useQueryClient()

    const commentReplies = useQuery({
        queryFn: () => getNewsReplies(params),
        queryKey: ["newsList", params]
    })

    useEffect(() => {
        if (commentReplies.isError) return toast.error(`${t("comments.genericError")} ${getErrorMessage(commentReplies.error)}`)
        // console.log(commentReplies.data , commentReplies.isPending , commentReplies.isError )
    }, [commentReplies])


    // like & dislike
    const commentLike = useMutation({
        mutationFn: ({like , CommentId}) => addCommentLikeNews(like , CommentId),
        onSuccess: () => {
            toast.success(t("comments.voteSaved")),
            queryClient.invalidateQueries({
                queryKey:["newsList"]
            })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    }) 

    const deleteCommentLike = useMutation({
        mutationFn: deleteCommentLikeNews,
        onSuccess: () => {
            toast.success(t("comments.voteDeleted"))
            queryClient.invalidateQueries({ queryKey: ["newsList"] })
        },
        onError: (error) => {
            toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`)
        },
    })

    useEffect(() => {
        if (commentLike.isPending || deleteCommentLike.isPending) toast(t("comments.loading"))
    }, [commentLike , deleteCommentLike])

    const handleLike = () => {
        if (currentUserIsLike) {
            deleteCommentLike.mutate(currentUserLikeId)
        } else {
            commentLike.mutate({like:true , CommentId:id})
        }
    }

    const handleDislike = () => {
        if (currentUserIsDissLike) {
            toast(t("comments.alreadyVoted"))
        } else {
            commentLike.mutate({like:false , CommentId:id})
        }
    }


    // add reply comment
    const createNewsReply = useMutation({
        mutationFn: addNewsReply,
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
        if (createNewsReply.isPending) toast(t("comments.loading"))
    }, [createNewsReply])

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
        <Fragment>
            <div className={`flex flex-col gap-2 ${isReply ? "ps-15" : ""}`}>
                <img 
                    src={user?.currentPictureAddress == null ? userIcon : user?.currentPictureAddress} 
                    className="w-10 h-10 rounded-full bg-gray-300" 
                />

                <div className="flex flex-col">
                    <span className="text-sm">{user?.fName} {user?.lName}</span>
                    <span className="text-xs text-[#787878]">{inserDate && handleDate(inserDate)}</span>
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

                    {/* add comment */}
                    <div className={`w-full ${showReply ? "block h-fit" : "hidden h-0"} py-5 bg-gray-100 p-3 rounded-2xl shadow transition-all`}>
                        <Formik
                            initialValues={{
                                newsId: newsId,
                                userIpAddress: "",
                                title: "",
                                describe: "",
                                userId: userId,
                                parentId: id
                            }}
                            validationSchema={validationSchema}
                            onSubmit={(values, { resetForm }) => createNewsReply.mutate(values, {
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
                            {dissLikeCount}
                        </span>
                    </div>
                </div>
            </div>
            {commentReplies?.data && 
                commentReplies.isPending ? 
                <SmallLoading size={40} /> : (
                <>
                <div className="absolute start-5 top-10 w-10 h-[calc(100%-9.5rem)] border-s-2 border-b-2 border-gray-300 rounded-es-2xl" />
                {commentReplies?.data && commentReplies?.data.map((replies, index) => (
                    <RepliesCard key={replies.id ?? index} {...replies} isReply />
                ))}
                </>
                
            )}
        </Fragment>
    )
}

export  {NewsCommentCard}