import instance from "../../interceptor";

export const getMyCourses = async (params) => {
    const response = await instance.get("/SharePanel/GetMyCourses", { params });
    return response
}