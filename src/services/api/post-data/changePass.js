import instance from "../../interceptor";

export const changePasswordRequest = (data) => instance.post("/SharePanel/ChangePassword", data);