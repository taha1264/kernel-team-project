import { useFormikContext } from "formik"
import { useTranslation } from "react-i18next"

const PanelVerificationButton = ({ isPending }) => {

    const { t, i18n } = useTranslation()

    const {values} = useFormikContext()

    return (
        <button 
            disabled={!values.twoStepAuth || isPending}
            className={`
                py-2 px-4 rounded-4xl mt-6
                ${values.twoStepAuth ? "bg-(--color-primary) hover:bg-(--color-primary2) cursor-pointer" : "bg-(--color-primary-soft)" } 
                text-white transition-colors
            `}
            type="submit"
            dir={i18n.dir()}
        >
            {t("security.text2")} 
        </button>
    )
}

export {PanelVerificationButton}