import instance from "../../interceptor";

export const getCourseReserve = async () => {
    const response = await instance.get("/SharePanel/GetMyCoursesReserve");
    return response
}