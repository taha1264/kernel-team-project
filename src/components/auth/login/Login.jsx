import { Link, useNavigate  } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { useEffect, useRef, useState } from "react"
import { loginRequest } from "../../../services/api/post-data/Login";
import * as Yup from "yup"
import passIcon from "../../../assets/icons/auth/lock-password-stroke-rounded 1.svg"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { setItem } from "../../../hooks/local-storage/Index";
import useAuthMutation from "../../../hooks/auth-mutation/Index";
import { useTranslation } from "react-i18next"
const Login = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: loginRequest,
        successMessage: (res, variables) => variables.rememberMe ? t("auth.messages.loginSuccess") : t("auth.messages.loginCodeSent"),
        onSuccess: (res, variables) => {
            if (variables.rememberMe) {
                setItem("token", res.token);
                navigate("/", { state: { skipExitBlocker: true } });
            } else {
                navigate("/auth/loginVerification", {
                    state: { phoneOrGmail: variables.phoneOrGmail },
                });
            };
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

    const firstField = {
        name:"phoneOrGmail",
        type:"text",
        holder:t("auth.fields.phoneOrEmail.placeholder"),
        label:t("auth.fields.phoneOrEmail.label"),
        icon: mailIcon
    }

    const secondField = {
        name:"password",
        type: letMeSeePassword,
        holder:t("auth.fields.password.placeholder"),
        label:t("auth.fields.password.label"),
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
        phoneOrGmail: "",
        password: "",
        rememberMe: false,
    }

    const validationSchema = Yup.object({
    phoneOrGmail: Yup.string().email(t("auth.validation.emailFormat")).required(t("auth.validation.emailRequired")),
    password: Yup.string().required(t("auth.validation.passwordRequired")).min(6,t("auth.validation.passwordWeak")).max(20,t("auth.validation.passwordLong")),
    })

    const authProps = {
        firstField:firstField,
        secondField:secondField,
        thirdField:true,
        canILook2:canILook,
        setCanILook2:setCanILook,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:t("auth.login.submit"),
        onSubmit: mutate,
        isPending: isPending,
        errorMessage: errorMessage,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-2xl md:text-4xl font-bold mb-2 text-[#272727]'>
                {t("auth.login.title")}
            </h1>

            <p className='text-[#787878] text-sm md:text-lg my-4 md:my-6 p-0 md:p-2'>
                {t("auth.login.subtitle")}
            </p>

            <AuthSubmit authProps={authProps}/>

            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727]'>
                <h2 className='text-center'>
                    {t("auth.login.noAccount")}
                </h2>
                <Link to='/auth/register' className="underline">
                    {t("auth.login.createAccount")}
                </Link>
            </div>
        </div>
        </div>
    )
}

export {Login}