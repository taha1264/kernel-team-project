import instance from "../../interceptor";

export const getMyAccounts = async () => {
    const response = await instance.get("/v2/multiAccount/myAccounts");
    return response
}