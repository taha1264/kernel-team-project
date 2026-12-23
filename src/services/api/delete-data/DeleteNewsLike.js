import instance from "../../interceptor"

export const deleteLikeNews = (likeId) => {
    return instance.delete("/News/DeleteLikeNews", { data: { deleteEntityId: likeId } })
}

export const deleteCommentLikeNews = (likeId) => {
    return instance.delete("/News/DeleteCommentLikeNews", { data: { deleteEntityId: likeId } })
}