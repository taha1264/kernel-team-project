import { Field } from "formik"

const ContactSubmitBigField = ({fieldId , label , fieldName , holder}) => {
    return (
        <div className="flex flex-col gap-3">
            <label htmlFor={fieldId} className=""> {label} </label>
            <Field 
                type="text"
                name={fieldName}
                id={fieldId}
                as="textarea"
                className="h-30 w-[750px] rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3 pt-2 resize-none"
                placeholder={holder}
            />
        </div>
    )
}

export {ContactSubmitBigField}