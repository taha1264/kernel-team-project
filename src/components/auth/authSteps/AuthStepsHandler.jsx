import stepOneIconActive from "../../../assets/icons/authLayout/mail-edit-02-stroke-rounded 1.svg"
import stepTwoIcon from "../../../assets/icons/authLayout/password-validation-stroke-rounded 2.svg"
import stepTwoIconActive from "../../../assets/icons/authLayout/password-validation-stroke-rounded 2(1).svg"
import stepThreeIcon from "../../../assets/icons/authLayout/user-account-stroke-rounded 2.svg"
import stepThreeIconActive from "../../../assets/icons/authLayout/user-account-stroke-rounded 2(1).svg"
import { AuthSteps } from "./authSteps/AuthSteps"
import { useLocation } from "react-router-dom"
import { useTranslation } from "react-i18next"

const AuthStepsHandler = () => {

    const { t } = useTranslation()

    const location = useLocation()

    const steps = location.pathname

    // locations for steps name

    const isLogin = 
        steps === "/auth" || 
        steps === "/auth/" || 
        steps === "/auth/loginVerification"

    const isRegister = 
        steps === "/auth/register" || 
        steps === "/auth/register/" || 
        steps === "/auth/register/step02" || 
        steps === "/auth/register/step03"

    const isForgetPassword = 
        steps === "/auth/forgetPassword" || 
        steps === "/auth/forgetPassword/" || 
        steps === "/auth/forgetPassword/step02"


    // active , notActive or pass

    const isStepOne = 
        steps === "/auth" || 
        steps === "/auth/" || 
        steps === "/auth/register" || 
        steps === "/auth/register/" || 
        steps === "/auth/forgetPassword" || 
        steps === "/auth/forgetPassword/"

    const isStepTwo = 
        steps === "/auth/loginVerification" ||
        steps === "/auth/register/step02" || 
        steps === "/auth/forgetPassword/step02"

    const isStepThree = steps === "/auth/register/step03"


    // style for active and not active steps  

    const iconStyle = {
    active:"w-14 h-14 md:w-15 md:h-15 bg-[#3772FF]",
    notActive:"w-10 h-10 m-2 md:m-2.5 bg-[#FEFDFF] max-md:border max-md:border-[#E4E4E4]"
}

    const textStyle = {
    active:"font-bold text-sm md:text-xl text-[#272727]",
    notActive:"text-xs md:text-md text-[#787878]",
    pass:"font-bold text-sm md:text-lg text-[#787878]"
}

    return (
        <div className="w-[88%] md:w-[80%] h-auto md:h-[50%] mx-auto flex flex-col justify-start mt-0 md:mt-[5%]">

            {/* step one */}
            <AuthSteps 
                icon={stepOneIconActive}
                stepName={
                    isLogin ? t("auth.steps.enterPhoneOrEmail") :
                    isRegister ? t("auth.steps.enterEmail") :
                    isForgetPassword && t("auth.steps.enterEmail")
                }  
                iconStyle={iconStyle.active}  
                textStyle={isStepOne ? textStyle.active : textStyle.pass}
            />

            {/* step two */}
            <AuthSteps 

            
                icon={isStepOne ? stepTwoIcon : stepTwoIconActive}
                stepName={
                    isLogin ? <>
                        {t("auth.steps.verifyCode")}
                        <span className="block text-xs md:hidden">{t("auth.steps.verifyCodeHint")}</span>
                    </> :
                    isRegister ? t("auth.steps.verifyEmailCode") :
                    isForgetPassword && t("auth.steps.enterNewPassword")
                }
                iconStyle={isStepOne ? iconStyle.notActive : iconStyle.active}
                textStyle={isStepOne ? textStyle.notActive : isStepTwo ? textStyle.active : isStepThree && textStyle.pass}
                
            />

            {/* step three */}
            {isRegister && <AuthSteps 
                icon={isStepThree ? stepThreeIconActive : stepThreeIcon}
                stepName={t("auth.steps.enterAccountInfo")}
                iconStyle={isStepThree ? iconStyle.active : iconStyle.notActive}
                textStyle={isStepThree ? textStyle.active : textStyle.notActive}
            />}
        </div>
    )
}

export {AuthStepsHandler}