import instance from "../../interceptor";

export const getTeacherDetails = async (params) => {
    const response = await instance.get("/Home/GetTeacherDetails",{params});
    return response
}