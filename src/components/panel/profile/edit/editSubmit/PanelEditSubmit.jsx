import { Form, Formik } from "formik"
import { PanelEditShortField } from "./fields/PanelEditShortField"
import { PanelEditBigField } from "./fields/PanelEditBigField"
import { PanelEditLongField } from "./fields/PanelEditLongField"
import { PanelEditRadioField } from "./fields/PanelEditRadioField"
import { Fragment, useEffect, useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { editProfileInfo } from "../../../../../services/api/put-data/editProfile"
import toast from "react-hot-toast"
import * as Yup from "yup"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

const PanelEditSubmit = ({ userInfo }) => {

    const { t, i18n } = useTranslation()

    const navigate = useNavigate()

    const [gender, setGender] = useState(userInfo?.gender)

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: editProfileInfo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profileInfo"]
            })
        }
    })

    useEffect(() => {
        setGender(userInfo?.gender)
    }, [userInfo])

    const handleSubmit = (value) => {
        const formData = new FormData()

        formData.append("LName" , value?.lastName)
        formData.append("FName" , value?.firstName)
        formData.append("UserAbout" , value?.aboutMe)
        formData.append("NationalCode" , value?.idNumber)
        formData.append("BirthDay" , value?.birthday)
        formData.append("Gender" , gender)
        formData.append("HomeAdderess" , value?.myLocation)

        mutate(formData)
    }

    useEffect(() => {
        if (isPending) toast(t("panelEdit.toast.loading"))
        else if (isSuccess) {
            toast.success(t("panelEdit.toast.success3"))
            navigate("/panel/profile/profilePicture")
        }
        else if (isError) toast.error(t("panelEdit.toast.error") + error.message)
    }, [isPending , isError , error , isSuccess , navigate])

    const validationSchema = Yup.object({
        firstName: Yup.string().required(t("panelEdit.firstName.required")).min(3,t("panelEdit.firstName.min")).max(20 , t("panelEdit.firstName.max")),
        lastName: Yup.string().required(t("panelEdit.lastName.required")).min(3,t("panelEdit.lastName.min")).max(20 , t("panelEdit.lastName.max")),
        aboutMe: Yup.string().max(440 , t("panelEdit.aboutMe.max")),
        idNumber: Yup.string().max(10 , t("panelEdit.isNumber.max")),
        birthday: Yup.date().required(t("panelEdit.birthday.required")),
        myGender: Yup.boolean(),
        myLocation: Yup.string().max(50,t("panelEdit.myLocation.max")),
    })

    return (
        <Fragment>
            {userInfo && <Formik
                initialValues={{
                    firstName: userInfo?.fName == null ? "" : userInfo?.fName, 
                    lastName: userInfo?.lName == null ? "" : userInfo?.lName,
                    aboutMe: userInfo?.userAbout == null ? "" : userInfo?.userAbout, 
                    phoneNumber: userInfo?.phoneNumber,
                    idNumber: userInfo?.nationalCode == null ? "" : userInfo?.nationalCode, 
                    birthday: userInfo?.nationalCode == null ? "" : userInfo?.birthDay,
                    email: userInfo?.email == null ? "" : userInfo?.email, 
                    myGender: gender,
                    myLocation: userInfo?.homeAdderess == null ? "" : userInfo?.homeAdderess,
                }}
                validationSchema={validationSchema}
                onSubmit={(value) => {
                    handleSubmit(value)
                }}
            >
                <Form>

                    <div className="flex flex-wrap gap-x-12 gap-y-8" dir={i18n.dir()}>

                        {/* first name */}
                        <PanelEditShortField 
                            label={t("panelEdit.fieldFirstName.label")} 
                            fieldName={"firstName"} 
                            fieldId={"userFname"} 
                            holder={t("panelEdit.fieldFirstName.holder")}
                        />

                        {/* last name */}
                        <PanelEditShortField 
                            label={t("panelEdit.fieldLastName.label")} 
                            fieldName={"lastName"} 
                            fieldId={"userLname"} 
                            holder={t("panelEdit.fieldLastName.holder")}
                        />

                        {/* about me */}
                        <PanelEditBigField 
                            label={t("panelEdit.fieldAboutMe.label")} 
                            fieldName={"aboutMe"} 
                            fieldId={"userAbout"} 
                            holder={t("panelEdit.fieldAboutMe.holder")}
                        />

                        {/* phone */}
                        <PanelEditShortField 
                            label={t("panelEdit.fieldPhone.label")} 
                            fieldName={"phoneNumber"} 
                            fieldId={"userPhoneNumber"} 
                            holder={t("panelEdit.fieldPhone.holder")}
                        />

                        {/* user id */}
                        <PanelEditShortField 
                            label={t("panelEdit.fieldUserId.label")} 
                            fieldName={"idNumber"} 
                            fieldId={"userId"} 
                            holder={t("panelEdit.fieldUserId.holder")}
                        />

                        {/* birthday */}
                        <PanelEditShortField 
                            type={"date"}
                            label={t("panelEdit.fieldBirthday.label")} 
                            fieldName={"birthday"} 
                            fieldId={"userBirthday"} 
                            holder={t("panelEdit.fieldBirthday.holder")}
                        />

                        {/* gender */}
                        <PanelEditRadioField 
                            label={t("panelEdit.fieldGender.label")} 
                            fieldName={"myGender"}
                            gender={gender}
                            setGender={setGender}
                        />

                        {/* email */}
                        <PanelEditLongField
                            label={t("panelEdit.fieldEmail.label")} 
                            fieldName={"email"} 
                            fieldId={"userEmail"} 
                            holder={t("panelEdit.fieldEmail.holder")}
                        />

                        {/* location */}
                        <PanelEditBigField 
                            label={t("panelEdit.fieldLocation.label")} 
                            fieldName={"myLocation"} 
                            fieldId={"userLocation"} 
                            holder={t("panelEdit.fieldLocation.holder")}
                        />
                    </div>

                    <button 
                        disabled={isPending}
                        className="
                            py-2.5 px-5 mt-8
                            bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                            transition-colors cursor-pointer
                            text-white rounded-4xl text-lg
                        " 
                        type="submit"
                    > 
                        {t("panelEdit.textButton")}
                    </button>
                </Form>
            </Formik>}
        </Fragment>
    )
}

export {PanelEditSubmit}