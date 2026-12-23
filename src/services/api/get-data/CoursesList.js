import instance from "../../interceptor";

export const getCoursesList = async (params) => {
    const response = await instance.get("/Home/GetCoursesWithPagination",{params});
    return response
}

export const getCoursesListLevel = async () => {
    const response = await instance.get("/CourseLevel/GetAllCourseLevel");
    return response
}

export const getCoursesListTech = async () => {
    const response = await instance.get("/Home/GetTechnologies");
    return response
}