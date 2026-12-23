import instance from "../../interceptor";

export const getAllTeachers = async () => {
    const response = await instance.get("/Home/GetTeachers");
    return response
}