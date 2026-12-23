import instance from "../../interceptor";

export const getUnseenNotifications = async () => {
    const response = await instance.get("/v2/notification/alert/mineNoSeen");
    return response
}