import instance from "../../interceptor";

export const getCoursesFilterPage = async (params) => {
    const response = await instance.get("/Home/GetCourseDetails",{params});
    return response
}

export const getCoursesComments = async (CourseId) => {
    const response = await instance.get(`/Course/GetCourseCommnets/${CourseId}`);
    return response
}

export const getCourseReplies = async (CourseId , CommentId) => {
    const response = await instance.get(`/Course/GetCourseReplyCommnets/${CourseId}/${CommentId}`,);
    return response
}

export const getMyCourseComments = async () => {
    const response = await instance.get("/SharePanel/GetMyCoursesComments",);
    return response
}