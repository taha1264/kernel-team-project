import instance from "../../interceptor"

const mapTickets = c => ({
  id: c.id,
	userId: c.userId,
	supporterId: c.supporterId,
  title: c.problem,
	describe: c.describe,
  insetDate: c.insetDate,
  updateDate: c.updateDate,
  isDone: c.isDone
})

export const getMyTicketsUser = async (params) => {
  const data = await instance.get('/ticket/AllTicketsMineUser', { params })

  return (data || []).map(mapTickets)
}

export const getTicketDetails = id => {
  const response = instance.get(`/ticket/message/chatDetailUser/${id}`)
  return response
}

export const getAutoComplete = text => {
  const response = instance.get(`/ticket/autoComplete/${text}`)
  return response
}