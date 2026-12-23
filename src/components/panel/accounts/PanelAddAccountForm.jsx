import { useQueryClient } from "@tanstack/react-query"
import { ErrorMessage, Field, Form, Formik } from "formik"
import * as Yup from "yup"
import useAuthMutation from "../../../hooks/auth-mutation/Index"
import { setItem } from "../../../hooks/local-storage/index"
import { addAccount } from "../../../services/api/post-data/AddAccount"
import { useTranslation } from "react-i18next"

const fieldClass = "h-12 w-full rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3"

const PanelAddAccountForm = ({handleBack}) => {

    const { t, i18n } = useTranslation()

    const queryClient = useQueryClient()

    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: addAccount,
        successMessage: t("panelAccount.toast.success2"),
        onSuccess: (res) => {
            if (res?.token) setItem("token", res.token)
            queryClient.invalidateQueries()
            handleBack()
        },
    })

    const initialValues = {
        phoneOrGmail: "",
        password: "",
    }

    const validationSchema = Yup.object({
        phoneOrGmail: Yup.string().required(t("panelAccount.phoneOrGmail")),
        password: Yup.string().required(t("panelAccount.password")),
    })

    const handleSubmit = (values) => {
        mutate({ ...values, rememberMe: true })
    }

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            <Form className="flex flex-col gap-4">

                <div className="flex flex-col gap-1" dir={i18n.dir()}>
                    <label htmlFor="phoneOrGmail">{t("panelAccount.field1.text1")}</label>
                    <Field
                        name="phoneOrGmail"
                        id="phoneOrGmail"
                        className={fieldClass}
                        placeholder={t("panelAccount.field1.holder")}
                    />
                    <ErrorMessage name="phoneOrGmail" className="text-red-600 text-xs" component={"span"}/>
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="password">{t("panelAccount.field2.text1")}</label>
                    <Field
                        type="password"
                        name="password"
                        id="password"
                        className={fieldClass}
                        placeholder={t("panelAccount.field2.holder")}
                    />
                    <ErrorMessage name="password" className="text-red-600 text-xs" component={"span"}/>
                </div>

                {errorMessage && (
                    <span className="text-red-600 text-sm">{errorMessage}</span>
                )}

                <div className="flex items-center gap-3">
                    <button
                        disabled={isPending}
                        className="
                            h-11 px-8 rounded-xl
                            bg-(--color-primary) hover:bg-(--color-boxHeaderAccount)
                            text-white text-[15px] cursor-pointer
                            transition-colors shadow
                        "
                        type="submit"
                    >
                        {isPending ? t("panelAccount.buttons.text3") : t("panelAccount.buttons.text4")}
                    </button>

                    <button
                        onClick={handleBack}
                        className="
                            h-11 px-8 rounded-xl
                            border border-(--color-Footer) hover:bg-(--color-body3)
                            text-[15px] cursor-pointer
                            transition-colors shadow
                        "
                        type="button"
                    >
                        {t("panelAccount.back")}
                    </button>
                </div>
            </Form>
        </Formik>
    )
}

export {PanelAddAccountForm}