import instance from "../../interceptor";

export const createBase = body => instance.post("/ticket/createTicket",body)

export const postSendMessageUser = body => instance.post('/ticket/message/sendUser', body)

export const postAddOverviewOfAnExistTicket = body => instance.post('/ticket/ExistTicket/addOverview', body)