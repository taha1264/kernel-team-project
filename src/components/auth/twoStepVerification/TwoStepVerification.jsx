import { Form, Formik } from "formik"
import { VerificationField } from "../authSubmit/verificationField/VerificationField"
import timeIcon from "../../../assets/icons/auth/time-quarter-pass-stroke-rounded 1.svg"
import { Link } from "react-router-dom"
import { NormalField } from "../authSubmit/normalField/NormalField"
import { useTranslation } from "react-i18next"

const TwoStepVerification = ({authProps}) => {

    const { t } = useTranslation()

    const {
        verificationField ,
        linkTo = undefined,
        linkIcon = undefined,
        linkNote = undefined,
        initialValue, 
        validationSchema , 
        buttonText,
        onSubmit,
        isPending,
        errorMessage,
    } = authProps

    return (
        <Formik
            initialValues={initialValue}
            onSubmit={onSubmit}
            validationSchema={validationSchema}
        >
            <Form>
                {errorMessage && (
                    <div className="w-full mb-3 px-4 py-2 rounded-2xl bg-red-50 border border-red-300 text-red-600 text-sm">
                        {errorMessage}
                    </div>
                )}

                {authProps.phoneField && <NormalField fieldDetails={authProps.phoneField}/>}
                {/* verification field */}
                <VerificationField verificationField={verificationField}/>

                <button
                    type="submit"
                    disabled={isPending}
                    className="
                        w-full h-[14%] bg-[#3772FF] hover:bg-[#0651ff] 
                        font-bold py-[2.5%] mt-[5%] rounded-4xl cursor-pointer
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

                <div className="flex flex-wrap items-center gap-2 mt-[4%]">
                        {/* the timer */}
                        <div
                            className='
                                flex justify-center items-center gap-2 
                                px-[3%] py-[1.5%] bg-[#3772FF3B]
                                rounded-3xl transition-all
                            '
                        >
                            <img src={timeIcon} alt="" />
                            <span className="text-sm md:text-md text-[#3772FF] ms-auto font-bold text-center">
                                02:20
                            </span>
                        </div>
                        <div className='text-sm md:text-base text-[#3772FF] underline font-bold cursor-pointer'>{t("auth.form.resendCode")}</div>

                    {linkTo && <Link
                        to={linkTo}
                        className='
                            flex justify-center items-center gap-2 
                            ms-auto px-[3%] py-[1.5%] bg-[#3772FF3B] hover:bg-[#0b44c852]
                            rounded-3xl cursor-pointer transition-all
                        '
                    >
                        <img src={linkIcon}/>
                        <span className="text-sm md:text-md text-[#3772FF] ms-auto font-bold text-center">
                            {linkNote}
                        </span>
                    </Link>}
                </div>
            </Form>
        </Formik>
    )
}

export {TwoStepVerification}