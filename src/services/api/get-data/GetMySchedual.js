import instance from "../../interceptor"

export const getMySchedual = async () => {
    const response = await instance.get("/Schedual/GetMine");
    return response
}