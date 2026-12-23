import instance from "../../interceptor";

export const getLandingReport = async () => {
    const response = await instance.get("/Home/LandingReport");
    return response
}