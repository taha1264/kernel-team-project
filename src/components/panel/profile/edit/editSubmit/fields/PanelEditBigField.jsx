import { ErrorMessage, Field } from "formik"

const PanelEditBigField = ({label , fieldName , fieldId , holder}) => {
    return (
        <div className="flex flex-col gap-1 w-full md:w-fit">
            <label htmlFor={fieldId} className=""> {label} </label>
            <Field 
                type="text"
                name={fieldName}
                id={fieldId}
                as="textarea"
                className="h-25 w-full md:w-172 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3 pt-2 resize-none"
                placeholder={holder}
            />
            <ErrorMessage name={fieldName} className='text-red-600' component={"span"}/>
        </div>
    )
}

export {PanelEditBigField}