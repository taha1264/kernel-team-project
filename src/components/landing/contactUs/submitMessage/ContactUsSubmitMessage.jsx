import { Form, Formik } from "formik"
import { useTranslation } from "react-i18next"
import { ContactSubmitBigField } from "./fields/ContactSubmitBigField"
import { ContactSubmitNormalField } from "./fields/ContactSubmitNormalField"

const ContactUsSubmitMessage = () => {

    const { t } = useTranslation()

    return (
        <Formik
            initialValues={{
                messageToUs: "",
                messageWithName: "",
                messageWithEmail: "",
                messageWithLink: "",
            }}
            onSubmit={(value) => console.log(value)}
        >
            <Form>
                {/* message */}
                <div className="w-550">
                    <ContactSubmitBigField 
                        fieldId="user-message" 
                        label={t("contactUs.form.messageLabel")} 
                        fieldName="messageToUs" 
                        holder={t("contactUs.form.messagePlaceholder")}
                    />
                </div>

                {/* user info */}
                <div className="flex items-center flex-wrap gap-4 my-5">

                    <ContactSubmitNormalField 
                        fieldId="user-name" 
                        label={t("contactUs.form.nameLabel")} 
                        fieldName="messageWithName" 
                        holder={t("contactUs.form.namePlaceholder")}
                    />

                    <ContactSubmitNormalField 
                        fieldId="user-email" 
                        label={t("contactUs.form.emailLabel")}
                        fieldName="messageWithEmail" 
                        holder={t("contactUs.form.emailPlaceholder")}
                    />

                    <ContactSubmitNormalField 
                        fieldId="user-link" 
                        label={t("contactUs.form.phoneLabel")} 
                        fieldName="messageWithLink" 
                        holder={t("contactUs.form.phonePlaceholder")}
                    />
                </div>
                
                <button 
                    className="py-2 px-4 rounded-4xl bg-(--color-primary) hover:bg-(--color-primary2) transition-colors cursor-pointer text-white"
                    type="submit"
                >
                    {t("contactUs.form.submit")}
                </button>
            </Form>
        </Formik>
    )
}

export {ContactUsSubmitMessage}