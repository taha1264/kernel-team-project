import instance from "../../interceptor";

export const addCourseLike = (courseId) => {
    return instance.post("/Course/AddCourseLike", null, { params: { CourseId: courseId } })
}

export const addCourseDissLike = (courseId) => {
    return instance.post("/Course/AddCourseDissLike", null, { params: { CourseId: courseId } })
}

export const addCourseCommentLike = (commentId) => {
    return instance.post("/Course/AddCourseCommentLike", null, { params: { CourseCommandId: commentId } })
}

export const addCourseCommentDislike = (commentId) => {
    return instance.post("/Course/AddCourseCommentDissLike", null, { params: { CourseCommandId: commentId } })
}