import instance from "../../interceptor";

export const deleteFavoriteNews = (favoriteId) => {
    return instance.delete("/News/DeleteFavoriteNews", { data: { deleteEntityId: favoriteId } })
}