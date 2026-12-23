import instance from "../../interceptor"

export const deleteCourseLike = (likeId) => {
    const formData = new FormData()
    formData.append("CourseLikeId", likeId)

    return instance.delete("/Course/DeleteCourseLike", { data: formData })
}

export const deleteCourseDisLike = (disLikeId) => {
    const formData = new FormData()
    formData.append("CourseDissLikeId", disLikeId)

    return instance.delete("/Course/DeleteCourseDissLike", { data: formData })
}

export const deleteCourseFavorite = (favoriteId) => {
    const formData = new FormData()
    formData.append("CourseFavoriteId", favoriteId)

    return instance.delete("/Course/DeleteCourseFavorite", { data: formData })
}

export const deleteCourseCommentLike = (commentId) => {
    return instance.delete("/Course/DeleteCourseCommentLike", { params: { CourseCommandId: commentId } })
}