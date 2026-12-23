import instance from "../../interceptor";

export const getStudentHomework = async () => {
    const response = await instance.get("/Session/StudentHomeworkList");
    return response
}