import instance from "../../interceptor";

export const patchCloseTicketUser = ticketId => instance.patch(`/ticket/closeTicket/${ticketId}`)

export const patchSeenMessage = messageId => instance.patch(`/message/seen/${messageId}`)