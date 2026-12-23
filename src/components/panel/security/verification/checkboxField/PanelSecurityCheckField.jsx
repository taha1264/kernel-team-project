import { Field, useFormikContext } from "formik"
import checkIcon from "../../../../../assets/icons/auth/check-svgrepo-com.svg"
import { useTranslation } from "react-i18next"

const PanelSecurityCheckField = () => {

    const { t, i18n } = useTranslation()

    const { values } = useFormikContext()

    return (
        <div className="flex items-center gap-1 mt-5" dir={i18n.dir()}>
            <label htmlFor="activeVerification" className='text-sm font-bold p-[1%]'>
                {t("security.text1")} 
            </label>
            <Field 
                type="checkbox" 
                id='activeVerification' 
                name='twoStepAuth' 
                className="
                    w-5 h-5 appearance-none cursor-pointer
                    rounded-md border border-[#ccc] bg-[#eee] 
                    checked:border-blue-600 checked:bg-blue-600
                    "
                style={{
                    backgroundImage:values.twoStepAuth && `url("${checkIcon}")`,
                    backgroundSize:"cover",
                    backgroundPosition:"center"
                }}
                />
        </div>
    )
}

export {PanelSecurityCheckField}