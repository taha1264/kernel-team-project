import instance from "../../interceptor";

export const deleteCourseReserve = (id) => {
    return instance.delete("/CourseReserve", { data: { id } })
}