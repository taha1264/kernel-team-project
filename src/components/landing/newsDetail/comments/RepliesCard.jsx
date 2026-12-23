import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { useEffect } from "react"
import toast from "react-hot-toast"
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg"
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg"
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg"
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addCourseCommentDislike, addCourseCommentLike } from "../../../../services/api/post-data/CourseLikeDislike"
import { deleteCourseCommentLike } from "../../../../services/api/delete-data/DeleteCourseLike"
import { addCommentLikeNews } from "../../../../services/api/post-data/AddNewsLike"
import { deleteCommentLikeNews } from "../../../../services/api/delete-data/DeleteNewsLike"
import { useTranslation } from "react-i18next"
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

const RepliesCard = (props) => {

    const { t, i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const queryClient = useQueryClient()

    const {
        id,
        title , 
        describe , 
        inserDate , 
        insertDate,
        likeCount , 
        dissLikeCount=undefined ,
        disslikeCount=undefined,
        author=undefined,
        pictureAddress=undefined,
        currentUserIsLike,
        currentUserIsDissLike,
        currentUserLikeId,
        isCourse
    } = props

    const handleDate = (date) => {
        return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
            calendar: isFa ? "persian" : "gregory",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "Asia/Tehran",
        }).format(new Date(date))
    }


    // courses
    const courseCommentLike = useMutation({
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

    const deleteCoursesCommentLike = useMutation({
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
        if (courseCommentLike.isPending) toast(t("comments.loading"))
    }, [courseCommentLike])

    const handleCourseLike = () => {
        if (currentUserIsLike && !deleteCoursesCommentLike.isPending) {
            deleteCoursesCommentLike.mutate(id)
        } else if (!courseCommentLike.isPending) {
            courseCommentLike.mutate(id)
        }
    }

    const courseCommentDislike = useMutation({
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
        if (courseCommentDislike.isPending) toast(t("comments.loading"))
    }, [courseCommentDislike])

    const handleCourseDislike = () => {
        if (currentUserIsDissLike) {
            // deleteCommentLike.mutate(id)
        } else if (!courseCommentDislike.isPending) {
            courseCommentDislike.mutate(id)
        }
    }


    // news
    const newsCommentLike = useMutation({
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

    const deleteNewsCommentLike = useMutation({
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
        if (newsCommentLike.isPending || deleteNewsCommentLike.isPending) toast(t("comments.loading"))
    }, [newsCommentLike , deleteNewsCommentLike])

    const handleNewsLike = () => {
        if (currentUserIsLike) {
            deleteNewsCommentLike.mutate(currentUserLikeId)
        } else {
            newsCommentLike.mutate({like:true , CommentId:id})
        }
    }

    const handleNewsDislike = () => {
        if (currentUserIsDissLike) {
            toast(t("comments.alreadyVoted"))
        } else {
            newsCommentLike.mutate({like:false , CommentId:id})
        }
    }

    return (
        <div className={`flex flex-col gap-2 ps-15`}>

            <img 
                src={!pictureAddress ? userIcon : pictureAddress} 
                className="w-10 h-10 rounded-full bg-gray-300" 
            />

            <div className="flex flex-col">
                <span className="text-sm">{author ? author : t("comments.unknownUser")}</span>
                <span className="text-xs text-[#787878]">
                    {inserDate ? handleDate(inserDate) : insertDate && handleDate(insertDate)}
                </span>
            </div>

            <h3 className="font-bold ps-18">{title}</h3>
            <p className="text-sm ps-18">{describe}</p>

            <div className="flex items-center gap-4 ps-18 text-xs ">

                {/* like */}
                <span className='flex items-center gap-1'>
                    <img 
                        onClick={isCourse ? handleCourseLike : handleNewsLike} 
                        src={currentUserIsLike ? likeIconActive : likeIcon}
                        alt={t("comments.like")} 
                        className='w-5 h-5 cursor-pointer rounded-2xl'
                    />
                    {likeCount}
                </span>

                {/* dislike */}
                <span className='flex items-center gap-1'>
                    <img 
                        onClick={isCourse ? handleCourseDislike : handleNewsDislike} 
                        src={currentUserIsDissLike ? dislikeIconActive : dislikeIcon}
                        alt={t("comments.dislike")} 
                        className='w-5 h-5 cursor-pointer rounded-2xl'
                    />
                    {dissLikeCount ? dissLikeCount : disslikeCount}
                </span>
            </div>
        </div>
    )
}

export {RepliesCard}