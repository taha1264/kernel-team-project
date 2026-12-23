import instance from "../../interceptor";

export const addCourseRate = (data) => {
    return instance.post("/Course/SetCourseRating", null, { params: data })
}

export const addNewsRate = (data) => {
    return instance.post("/News/NewsRate", null, { params: data })
}