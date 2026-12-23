import { Form, Formik } from "formik"
import telegramIcon from "../../../../assets/icons/panel/telegram-stroke-rounded 2.svg"
import linkedinIcon from "../../../../assets/icons/panel/linkedin-02-stroke-rounded 1.svg"
import { PanelUserLinkField } from "./fields/PanelUserLinkField"
import { useSelector } from "react-redux"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { editProfileInfo } from "../../../../services/api/put-data/editProfile"
import { useEffect } from "react"
import toast from "react-hot-toast"
import * as Yup from "yup"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

const PanelEditUserLinks = () => {

    const { t, i18n } = useTranslation()

    const navigate = useNavigate()

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: editProfileInfo,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profileInfo"]
            })
        }
    })

    const handleSubmit = (value) => {

        const formData = new FormData()

        formData.append("TelegramLink" , value?.myTelegram)
        formData.append("LinkdinProfile" , value?.myLinkedin)
        formData.append("BirthDay" , userInfo?.birthDay)
        formData.append("Gender" , userInfo?.gender)

        mutate(formData)
    }

    useEffect(() => {
        if (isPending) toast(t("panelProfile.toast.loading"))
        else if (isSuccess) {
            toast.success(t("panelProfile.toast.success"))
            navigate("/panel/dashboard")
        }
        else if (isError) toast.error(t("panelProfile.toast.error") + error.message)
    }, [isPending , isError , error , isSuccess , navigate])

    const validationSchema = Yup.object({
        myTelegram: Yup.string().url(t("panelProfile.myTelegram.url")).min(3,t("panelProfile.myTelegram.min")),
        myLinkedin: Yup.string().url(t("panelProfile.myTelegram.url")).min(3,t("panelProfile.myLinkedin.min")),
    })

    return (
        <div dir={i18n.dir()}>
            {userInfo && <Formik
                initialValues={{
                    myTelegram: userInfo?.telegramLink, 
                    myLinkedin: userInfo?.linkdinProfile,
                }}
                onSubmit={(value) => handleSubmit(value)}
                validationSchema={validationSchema}
            >
                <Form className="flex flex-col gap-3">
                    <PanelUserLinkField 
                        label={t("panelProfile.fieldTell.label")}
                        fieldName={t("panelProfile.fieldTell.fieldName")}
                        FieldId={t("panelProfile.fieldTell.FieldId")}
                        holder={t("panelProfile.fieldTell.holder")}
                        icon={telegramIcon}
                    />

                    <PanelUserLinkField 
                        label={t("panelProfile.fieldLinkedin.label")}
                        fieldName={t("panelProfile.fieldLinkedin.fieldName")}
                        FieldId={t("panelProfile.fieldLinkedin.FieldId")} 
                        holder={t("panelProfile.fieldTell.holder")}
                        icon={linkedinIcon}
                    />

                    <button 
                        className="
                            py-2.5 px-5 mt-8 w-fit
                            bg-(--color-primary) hover:bg-(--color-boxHeaderAccount) 
                            transition-colors cursor-pointer
                            text-white rounded-4xl text-lg
                        " 
                        type="submit"
                    > 
                        {t("panelProfile.text3")}
                    </button>
                </Form>
            </Formik>}
        </div>
        
    )
}

export {PanelEditUserLinks}