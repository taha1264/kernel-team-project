import instance from "../../interceptor"

export const addExerciseFile = (formData) => {
    return instance.post("/Session/AddExerciseFile", formData)
}