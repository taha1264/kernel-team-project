import instance from "../../interceptor"

export const addProfileImage = (formData) => {
    return instance.post("/SharePanel/AddProfileImage" , formData)
}

export const selectProfileImage = (formData) => {
    return instance.post("/SharePanel/SelectProfileImage" , formData)
}