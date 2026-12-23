import instance from "../../interceptor";

export const addCourseFavorite = (courseId) => {
    return instance.post("/Course/AddCourseFavorite", { courseId })
}