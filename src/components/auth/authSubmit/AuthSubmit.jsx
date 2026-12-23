import { useTranslation } from "react-i18next"
import { CheckField } from "./CheckField/CheckField"
import { NormalField } from "./normalField/NormalField"
import { Form, Formik } from "formik"
import { VerificationField } from "./verificationField/VerificationField"


const AuthSubmit = ({authProps}) => {

    const { t } = useTranslation()

    const {
        firstField = undefined , 
        secondField = undefined ,
        thirdField = undefined ,
        codeField = undefined,  
        canILook1 = undefined , 
        setCanILook1 , 
        canILook2 = undefined , 
        setCanILook2 ,
        initialValue , 
        validationSchema , 
        buttonText,
        onSubmit,
        isPending,
        errorMessage,
    } = authProps

    return (
        <Formik
            initialValues={initialValue}
            onSubmit={ (value) => {
                onSubmit?.(value)
            }}
            validationSchema={validationSchema}
        >
            <Form>
                {errorMessage && (
                    <div className="w-full mb-3 px-4 py-2 rounded-2xl bg-red-50 border border-red-300 text-red-600 text-sm">
                        {errorMessage}
                    </div>
                )}

                {codeField && <VerificationField verificationField={codeField}/>}
                {firstField && <NormalField canILook={canILook1} setCanILook={setCanILook1} fieldDetails={firstField}/>}

                {secondField && <NormalField canILook={canILook2} setCanILook={setCanILook2} fieldDetails={secondField}/>}

                {thirdField && <CheckField />}

                <button 
                    type="submit"
                    disabled={isPending}
                    className="
                        w-full h-12 md:h-[14%] bg-[#3772FF] hover:bg-[#0651ff] 
                        font-bold text-sm md:text-base md:py-[2.5%] mt-6 md:mt-[5%] rounded-4xl cursor-pointer
                        text-white transition-all
                        flex items-center justify-center gap-2
                        disabled:opacity-70 disabled:cursor-not-allowed
                    "
                >
                    {isPending ? (
                        <>
                            <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                            {t("auth.form.sending")}
                        </>
                    ) : buttonText}
                </button>
            </Form>
        </Formik>
    )
}

export {AuthSubmit}