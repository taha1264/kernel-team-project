import { ErrorMessage, Field } from "formik"

const PanelEditShortField = ({type="text" , label , fieldName , fieldId , holder}) => {
    return (
        <div className="flex flex-col gap-1 w-full md:w-fit">
            <label htmlFor={fieldId} className=""> {label} </label>
            <Field 
                type={type}
                name={fieldName}
                id={fieldId}
                className="h-12 w-full md:w-80 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-3"
                placeholder={holder}
            />
            <ErrorMessage name={fieldName} className='text-red-600' component={"span"}/>
        </div>
    )
}

export {PanelEditShortField}