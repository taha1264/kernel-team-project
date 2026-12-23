import { Form, Formik } from "formik"
import { PanelSecurityCheckField } from "./checkboxField/PanelSecurityCheckField"
import { PanelVerificationButton } from "./submitButton/PanelVerificationButton"
import * as Yup from "yup"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { editSecuritySetting } from "../../../../services/api/put-data/editProfile"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { PanelActiveTwoStepField } from "./urlFields/PanelActiveTwoStepField"
import { useTranslation } from "react-i18next"

const PanelActiveVerification = () => {

    const { t, i18n } = useTranslation()

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: editSecuritySetting,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["getProfileInfo"]
            })
        }
    })

    useEffect(() => {
        if (isPending) toast(t("security.toast.loading"))
        else if (isSuccess) {
            toast.success(t("security.toast.success"))
        }
        else if (isError) toast.error(t("security.toast.error") + error.message)
    }, [isPending , isError , error , isSuccess])

    const validationSchema = Yup.object({
        recoveryEmail: Yup.string().email(t("security.recoveryEmail.email")).required(t("security.newPassword.required")),
        telegramUsername: Yup.string().required(t("security.telegramUsername.required")),
        twoStepAuth: Yup.boolean()
    })

    return (
        <Formik
            initialValues={{recoveryEmail: "" , telegramUsername: "" , twoStepAuth: false}}
            onSubmit={(values) => mutate(values)}
            validationSchema={validationSchema}
        >
            <Form className="panel-two-step-setting">
                <div className="flex items-center justify-between gap-5 w-full" dir={i18n.dir()}>
                    <PanelActiveTwoStepField 
                        fieldId={t("security.fieldEmail.fieldId")}
                        label={t("security.fieldEmail.label")}
                        fieldName={t("security.fieldEmail.fieldName")}
                        holder={t("security.fieldEmail.holder")}
                    />

                    <PanelActiveTwoStepField 
                        fieldId={t("security.fieldIdTell.fieldId")}
                        label={t("security.fieldIdTell.label")}
                        fieldName={t("security.fieldIdTell.fieldName")} 
                        holder={t("security.fieldIdTell.holder")} 
                    />
                </div>

                <PanelSecurityCheckField />

                <PanelVerificationButton isPending={isPending} />
            </Form>
        </Formik>
    )
}

export {PanelActiveVerification}