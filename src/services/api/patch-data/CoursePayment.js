import instance from "../../interceptor"

export const coursePaymentFirstStep = (reserveId , data) => {
    return instance.patch(`/NewVersion/CoursePayment/StepOneToPay/${reserveId}` , data)
}

export const coursePaymentTwoStep = (reserveId , data) => {
    return instance.patch(`/NewVersion/CoursePayment/StepTwoToPay/${reserveId}` , data)
}