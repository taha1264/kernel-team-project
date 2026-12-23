import instance from "../../interceptor"

export const deleteExerciseFile = (data) => {
    return instance.delete("/Session/DeleteExserciseFile", { data })
}