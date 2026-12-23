import { Field } from "formik"
import { useTranslation } from "react-i18next"

const PanelEditRadioField = ({ label , fieldName , gender , setGender}) => {

    const { t, i18n } = useTranslation()

    return (
        <div className="flex flex-col gap-1 w-full md:w-fit" dir={i18n.dir()}>
            <label className=""> {label} </label>

            <div className="flex items-center gap-8 md:gap-15 h-12">
                <div className="flex items-center gap-1">
                    <label htmlFor="userGender1" className="">
                        {t("panelEdit.textGender1")}
                    </label>
                    <Field 
                        type="radio"
                        name={fieldName}
                        id="userGender1"
                        value="male"
                        checked={gender === true}
                        onChange={() => setGender(true)}
                    />
                </div>
                <div className="flex items-center gap-1">
                    <label htmlFor="userGender2" className="">
                        {t("panelEdit.textGender2")}
                    </label>
                    <Field 
                        type="radio"
                        name={fieldName}
                        id="userGender2"
                        value="female"
                        checked={gender === false}
                        onChange={() => setGender(false)}
                    />
                </div>

                <p className="text-(--color-primary)">{t("panelEdit.textButton1")}</p>
            </div>
        </div>
    )
}

export {PanelEditRadioField}