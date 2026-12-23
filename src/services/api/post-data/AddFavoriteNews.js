import instance from "../../interceptor";

export const addFavoriteNews = (newsId) => {
    return instance.post("/News/AddFavoriteNews", null, { params: { NewsId: newsId } })
}