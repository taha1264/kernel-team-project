import { ErrorMessage, Field } from "formik"

const PanelUserLinkField = ({label , fieldName , FieldId , holder , icon}) => {
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={FieldId}> {label}</label>
            <Field 
                name={fieldName}
                id={FieldId}
                className="h-12 w-172 rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow indent-13"
                placeholder={holder}
                style={{
                    backgroundImage: `url("${icon}")`,
                    backgroundSize: "25px",
                    backgroundPosition: "98%",
                    backgroundRepeat: "no-repeat",
                }}
            />
            <ErrorMessage name={fieldName} className='text-red-600' component={"span"}/>
        </div>
    )
}

export {PanelUserLinkField}