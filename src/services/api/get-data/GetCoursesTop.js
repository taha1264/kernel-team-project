import instance from "../../interceptor";

export const getCoursesTop = async (params) => {
    const response = await instance.get("/Home/GetCoursesTop",{params});
    return response
}