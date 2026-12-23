import instance from "../../interceptor"

export const activeAccount = (id) => {
    return instance.patch(`/v2/multiAccount/activeAccount/${id}`)
}

export const removeAccount = (id) => {
    return instance.patch(`/v2/multiAccount/removeAccount/${id}`)
}