import instance from "../../interceptor";

export const forgetPasswordRequest = (data) => instance.post("/Sign/ForgetPassword", data);

export const ResetPasswordRequest = (data) => instance.post("/Sign/Reset", data);