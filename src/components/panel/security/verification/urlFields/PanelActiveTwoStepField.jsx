import { ErrorMessage, Field } from "formik"

const PanelActiveTwoStepField = ({fieldId , label , fieldName , holder}) => {

    return (
        <div className="flex flex-col gap-1 relative">
            <label htmlFor={fieldId} className=""> {label} </label>
            <Field 
                type="text"
                name={fieldName}
                id={fieldId}
                className="h-12 w-120 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3"
                placeholder={holder}
            />
            <ErrorMessage name={fieldName} className='text-red-600' component={"span"}/>
        </div>
    )
}

export {PanelActiveTwoStepField}