import { Field } from "formik"

const ContactSubmitNormalField = ({fieldId , label , type , fieldName , holder}) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={fieldId} className=""> {label} </label>
            <Field 
                type={type}
                name={fieldName}
                id={fieldId}
                className="h-12 w-60 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3"
                placeholder={holder}
            />
        </div>
    )
}

export {ContactSubmitNormalField}