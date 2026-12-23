import instance from "../../interceptor";

export const deleteCourseFavorite = (favoriteId) => {
    const formData = new FormData()
    formData.append("CourseFavoriteId", favoriteId)

    return instance.delete("/Course/DeleteCourseFavorite", { data: formData })
}