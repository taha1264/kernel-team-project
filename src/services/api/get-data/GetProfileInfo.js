import instance from "../../interceptor";

export const getProfileInfo = async () => {
    const response = await instance.get("/SharePanel/GetProfileInfo");
    return response
}