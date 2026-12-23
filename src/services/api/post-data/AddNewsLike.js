import instance from "../../interceptor";

export const addLikeNews = (NewsId) => {
    return instance.post(`/News/NewsLike/${NewsId}`)
}

export const addDislikeNews = (NewsId) => {
    return instance.post(`/News/NewsDissLike/${NewsId}`)
}

export const addCommentLikeNews = (like , CommentId) => {
    return instance.post(`/News/CommentLike/${CommentId}`, null, { params: { LikeType: like } })
}