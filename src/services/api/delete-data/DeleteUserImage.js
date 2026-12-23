import instance from "../../interceptor"

export const deleteUserImage = (formData) => {
    return instance.delete("/SharePanel/DeleteProfileImage" , {data:formData})
}