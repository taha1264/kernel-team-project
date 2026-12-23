import instance from "../../interceptor";

export const addAccount = (data) => {
    return instance.post("/v2/multiAccount/addAccount", data)
}