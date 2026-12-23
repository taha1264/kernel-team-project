import instance from "../../interceptor";

export const loginRequest = (data) => instance.post("/Sign/Login", data);

export const loginVerifyRequest = ({ code, phoneOrGmail }) =>
    instance.post(`/Sign/LoginTelegram/${code}/${phoneOrGmail}`);