import instance from "../../interceptor";

export const registerRequest = (data) => instance.post("/Sign/SendVerifyMessage", data);

export const verifyMessageRequest = (data) => instance.post("/Sign/VerifyMessage", data);

export const register = (data) => instance.post("/Sign/Register", data);