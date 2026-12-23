import instance from "../../interceptor";

export const editProfileInfo = (formData) => {
    return instance.put("/SharePanel/UpdateProfileInfo" , formData)
}

export const editSecuritySetting = (data) => {
    return instance.put("/SharePanel/EditSecurity" , data)
}