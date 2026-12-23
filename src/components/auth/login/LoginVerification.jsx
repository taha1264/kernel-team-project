import * as Yup from "yup"
import { useNavigate, useLocation } from "react-router-dom"
import { setItem } from "../../../hooks/local-storage/Index"
import { loginVerifyRequest } from "../../../services/api/post-data/Login"
import { TwoStepVerification } from "../twoStepVerification/TwoStepVerification"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import useAuthMutation from "../../../hooks/auth-mutation/Index"
import { useTranslation } from "react-i18next"
const LoginVerification = () => {

    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const phoneOrGmail = location.state?.phoneOrGmail;

    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: loginVerifyRequest,
        successMessage: t("auth.messages.loginSuccess"),
        onSuccess: (res) => {
            setItem("token", res.token)
            navigate("/", { state: { skipExitBlocker: true } })
        },
    });

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const verificationField = {
        name:"twoStepVerification",
        label:t("auth.fields.verificationCode.label")
    }

    const initialValue = {
        twoStepVerification: ""
    }

    const validationSchema = Yup.object({
        twoStepVerification: Yup.string().required(t("auth.validation.twoStepRequired")).min(6,t("auth.validation.twoStepIncomplete")).max(6),
    })

    const authProps = {
        verificationField:verificationField,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:t("auth.loginVerification.submit"),
        onSubmit: (values) => mutate({
            code: values.twoStepVerification,
            phoneOrGmail: phoneOrGmail,
            }),
            isPending: isPending,
        errorMessage: errorMessage,
        }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727]'>
                {t("auth.loginVerification.title")}
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                {t("auth.loginVerification.subtitle")}
            </p>

            <TwoStepVerification authProps={authProps}/>
        </div>
        </div>
    )
}

export {LoginVerification}