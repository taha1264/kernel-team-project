import instance from "../../interceptor";

export const getMyFavoriteCourses = async () => {
    const response = await instance.get("/SharePanel/GetMyFavoriteCourses");
    return response
}