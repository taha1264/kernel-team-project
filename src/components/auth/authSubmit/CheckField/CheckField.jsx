import { Field, useFormikContext } from 'formik'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import checkIcon from "../../../../assets/icons/auth/check-svgrepo-com.svg"
import forgetPassIcon from "../../../../assets/icons/auth/security-password-stroke-rounded 1.svg"

const CheckField = () => {

    const { t } = useTranslation()

    const { values } = useFormikContext()

    return (
        <div className='flex items-center my-[2%]'>
            <Field 
                type="checkbox" 
                id='rememberMe' 
                name='rememberMe' 
                className="
                    w-5 h-5 appearance-none cursor-pointer
                    rounded-md border border-[#ccc] bg-(--color-squareFooter)
                    checked:border-blue-600 checked:bg-blue-600
                    "
                style={{
                    backgroundImage:values.rememberMe && `url("${checkIcon}")`,
                    backgroundSize:"cover",
                    backgroundPosition:"center"
                }}
                />
            <label className='text-sm font-bold text-[#272727] p-[1%]'>
                {t("auth.form.rememberMe")}
            </label>

            <Link
                to={"/auth/forgetPassword"}
                className='
                    flex justify-center items-center gap-2 
                    ms-auto px-[3%] py-[1.5%] bg-[#3772FF3B] hover:bg-[#0b44c852]
                    rounded-3xl cursor-pointer transition-all
                '
            >
                <img src={forgetPassIcon} alt="" />
                <span className="text-sm md:text-md text-[#3772FF] ms-auto font-bold text-center">
                    {t("auth.form.forgetPassword")}
                </span>
            </Link>
        </div>
    )
}

export {CheckField}