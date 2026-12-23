import instance from "../../interceptor";

export const addCourseReserve = (data) => {
    return instance.post("/CourseReserve/ReserveAdd", data)
}