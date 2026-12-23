import instance from "../../interceptor"

export const addCourseUserHomeWork = (data) => {
    return instance.post("/Session/AddCourseUserHomeWork", data)
}