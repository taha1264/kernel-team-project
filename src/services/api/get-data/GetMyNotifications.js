import instance from "../../interceptor";

export const getMyNotifications = async () => {
    const response = await instance.get("/v2/notification/alert/mineAll");
    return response
}