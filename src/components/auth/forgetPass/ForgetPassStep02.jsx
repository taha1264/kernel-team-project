import { Link, useLocation, useNavigate } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { useEffect, useRef, useState } from "react"
import { ResetPasswordRequest } from "../../../services/api/post-data/ForgetPass"
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useAuthMutation from "../../../hooks/auth-mutation/Index"
import { useTranslation } from "react-i18next"
const ForgetPassStep02 = () => {

    const { t } = useTranslation();

    const navigate = useNavigate();
    const location = useLocation();
    const gmail = location.state?.email;

    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: ResetPasswordRequest,
        successMessage: t("auth.messages.passwordChanged"),
        onSuccess: () => {
            navigate("/auth");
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

    const [canILook , setCanILook] = useState(false)
    const [letMeSeePassword , setLetMeSeePassword] = useState("password")


    const codeField = {
    name: "resetValue",
    type: "text",
    holder: t("auth.fields.resetCode.placeholder"),
    label: t("auth.fields.resetCode.label"),
    icon: mailIcon
}

    const firstField = {
        name:"password",
        type:letMeSeePassword,
        holder:t("auth.fields.newPassword.placeholder"),
        label:t("auth.fields.newPassword.label"),
        icon: passIcon
    }

    const secondField = {
        name:"confirmPassword",
        type: letMeSeePassword,
        holder:t("auth.fields.confirmPassword.placeholder"),
        label:t("auth.fields.confirmPassword.label"),
        icon: passIcon
    }

    const handleVisiblePassword = () => {
        if (!canILook) {
            setLetMeSeePassword("password")
        }else {
            setLetMeSeePassword("text")
        }
    }

    useEffect(() => {
        handleVisiblePassword()
    }, [canILook])


    

    const initialValue = {
        confirmPassword: "",
        password: "",
        resetValue:"",
    }

    const validationSchema = Yup.object({
    password: Yup.string().required(t("auth.validation.passwordRequired")).min(6, t("auth.validation.passwordWeak")).max(20, t("auth.validation.passwordLong")),
    confirmPassword: Yup.string().required(t("auth.validation.confirmPasswordRequired")).oneOf([Yup.ref("password")], t("auth.validation.passwordsMismatch")),
    resetValue: Yup.string().required(t("auth.validation.codeRequired")),
})

    const authProps = {
        firstField:firstField,
        secondField:secondField,
        codeField: codeField,
        canILook1:canILook,
        canILook2:canILook,
        setCanILook1:setCanILook,
        setCanILook2:setCanILook,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:t("auth.forgetPass.step02.submit"),
        onSubmit: (values) => mutate({
            gmail: gmail,
            newPassword: values.password,
            resetValue: values.resetValue,
        }),
        isPending: isPending,
        errorMessage: errorMessage,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                {t("auth.forgetPass.step02.title")}
            </h1>
            <div className="text-nowrap">
            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                {t("auth.forgetPass.step02.subtitleLine1")}
                <br/>
                {t("auth.forgetPass.step02.subtitleLine2")}
            </p>
            </div>
            
            <AuthSubmit authProps={authProps}/>
            
            
        </div>
        </div>
    )
}

export {ForgetPassStep02}