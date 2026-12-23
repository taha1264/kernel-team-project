import { Form, Formik } from "formik"
import { PanelPassField } from "../passField/PanelPassField"
import * as Yup from "yup"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { changePasswordRequest } from "../../../../services/api/post-data/changePass"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"

const PanelChangePass = () => {

    const { t, i18n } = useTranslation()

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: changePasswordRequest,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profileInfo"]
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
        oldPassword: Yup.string().required(t("security.oldPassword.required")),
        newPassword: Yup.string().required(t("security.newPassword.required")).min(6,t("security.newPassword.min")).max(20,t("security.newPassword.max")),
    })

    return (
        <Formik
            initialValues={{oldPassword:"" , newPassword:""}}
            onSubmit={(values) =>  mutate(values)}
            validationSchema={validationSchema}
        >
            <Form className="panel-change-pass">
                <div className="flex items-center justify-between gap-5 w-full" dir={i18n.dir()}>
                    <PanelPassField 
                        fieldId={t("security.fieldPass.fieldId")}
                        label={t("security.fieldPass.label")}
                        fieldName={t("security.fieldPass.fieldName")} 
                        holder={t("security.fieldPass.holder")}
                    />

                    <PanelPassField 
                        fieldId={t("security.fieldNewPass.fieldId")} 
                        label={t("security.fieldNewPass.label")}
                        fieldName={t("security.fieldNewPass.fieldName")} 
                        holder={t("security.fieldNewPass.holder")}
                    />
                </div>
                

                <button 
                    className="
                        py-2 px-4 rounded-4xl mt-6
                        bg-(--color-primary) hover:bg-(--color-primary2) 
                        cursor-pointer text-white transition-colors
                    " 
                    type="submit"
                    disabled={isPending}
                >
                    {t("security.text3")}
                </button>
            </Form>
        </Formik>
    )
}

export {PanelChangePass}