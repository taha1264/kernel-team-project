import instance from "../../interceptor";

export const getMyFavoriteNews = async () => {
    const response = await instance.get("/SharePanel/GetMyFavoriteNews");
    return response
}