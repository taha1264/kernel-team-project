import { Link, useNavigate  } from "react-router-dom"
import { forgetPasswordRequest } from "../../../services/api/post-data/ForgetPass"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import useAuthMutation from "../../../hooks/auth-mutation/Index"
import { useTranslation } from "react-i18next"
const ForgetPassStep01 = () => {

    const { t } = useTranslation();

    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const navigate = useNavigate();
    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: forgetPasswordRequest,
        successMessage: t("auth.messages.resetCodeSent"),
        onSuccess: (res, variables) => {
            navigate("/auth/forgetPassword/step02", {
                state: { email: variables.email },
            });
        },
    });

    const firstField = {
        name:"gmail",
        type:"email",
        holder:t("auth.fields.email.placeholder"),
        label:t("auth.fields.email.label"),
        icon: mailIcon
    }
    

    const initialValue = {
        gmail: "",
    }

    const validationSchema = Yup.object({
    gmail: Yup.string().email(t("auth.validation.emailFormat")).required(t("auth.validation.emailRequired")),
    })

    const authProps = {
        firstField:firstField,
        initialValue:initialValue,
        validationSchema:validationSchema,
        buttonText:t("auth.forgetPass.step01.submit"),
        onSubmit: (values) => mutate({
            email: values.gmail,
            baseUrl: "https://localhost:5173/resetpassword",
        }),
            isPending: isPending,
        errorMessage: errorMessage,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] md:w-[80%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-3xl md:text-4xl font-bold mb-2 text-[#272727] whitespace-nowrap'>
                {t("auth.forgetPass.step01.title")}
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2 text-nowrap'>
                {t("auth.forgetPass.step01.subtitleLine1")}
                <br />
                {t("auth.forgetPass.step01.subtitleLine2")}
                
            </p>

            
            <AuthSubmit authProps={authProps}/>
            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727] text-nowrap'>
                <h2 className='text-center'>
                    {t("auth.forgetPass.step01.remembered")}
                    <Link to='/auth' className="underline text-nowrap">
                    {t("auth.forgetPass.step01.login")}
                    </Link>
                </h2>
                
            </div>
            
        </div>
        </div>
    )
}

export {ForgetPassStep01}