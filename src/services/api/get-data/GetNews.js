import instance from "../../interceptor";

export const getNewsFilterPage = async (params) => {
    const response = await instance.get("/News",{params});
    return response
}

export const getNewsCategoryList = async () => {
    const response = await instance.get("/News/GetListNewsCategory");
    return response
}

export const getNewsDetailPage = async (params) => {
    const response = await instance.get(`/News/${params.Id}`);
    return response
}

export const getNewsComments = async (params) => {
    const response = await instance.get("/News/GetNewsComments",{params});
    return response
}

export const getNewsReplies = async (params) => {
    const response = await instance.get("/News/GetRepliesComments",{params});
    return response
}

export const getMyNewsComments = async () => {
    const response = await instance.get("/SharePanel/GetMyNewsComments",);
    return response
}