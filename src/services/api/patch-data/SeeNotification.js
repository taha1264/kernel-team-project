import instance from "../../interceptor"

export const seeNotification = (id) => {
    return instance.patch(`/v2/notification/alert/see/${id}`)
}