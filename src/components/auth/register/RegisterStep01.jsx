import { Link, useNavigate  } from "react-router-dom"
import { AuthSubmit } from "../authSubmit/AuthSubmit"
import { registerRequest } from "../../../services/api/post-data/Register";
import * as Yup from "yup"
import mailIcon from "../../../assets/icons/auth/mail-02-stroke-rounded 1.svg"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import useAuthMutation from "../../../hooks/auth-mutation";
import { useTranslation } from "react-i18next"
const RegisterStep01 = () => {

    const { t } = useTranslation();

    const navigate = useNavigate();

    const { mutate, isPending, errorMessage } = useAuthMutation({
        mutationFn: registerRequest,
        successMessage: t("auth.messages.registerCodeSent"),
        onSuccess: (res, variables) => {
            navigate("/auth/register/step02",{ state: {gmail: variables.gmail}});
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
        buttonText:t("auth.register.step01.submit"),
        onSubmit: mutate,
        isPending: isPending,
        errorMessage: errorMessage,
    }

    return (
        <div ref={layoutRef}>
        <div className="w-[88%] max-md:mx-auto md:w-[100%] max-w-xl h-auto md:h-[85%]">
            <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-[#272727] text-balance'>
                {t("auth.register.step01.title")}
            </h1>

            <p className='text-[#787878] text-base md:text-lg my-4 md:my-6 p-1 md:p-2'>
                {t("auth.register.step01.subtitleLine1")}
                {" "}<br className="max-md:hidden"/>
                {t("auth.register.step01.subtitleLine2")}
            </p>
            

            <AuthSubmit authProps={authProps}/>

            <div className='p-4 m-auto text-sm md:text-lg font-bold flex flex-wrap gap-2 justify-center text-[#272727]'>
                <h2 className='text-center'>
                    {t("auth.register.step01.haveAccount")}
                </h2>
                <Link to='/auth' className="underline">
                    {t("auth.register.step01.login")}
                </Link>
            </div>
        </div>
        </div>
    )
}

export {RegisterStep01}