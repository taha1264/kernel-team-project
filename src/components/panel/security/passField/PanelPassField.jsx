import { ErrorMessage, Field } from "formik"
import { useState } from "react"
import eyeLight from "../../../../assets/icons/auth/view-stroke-rounded 1.svg"

const PanelPassField = ({ fieldId, label, fieldName, holder }) => {

    const [canILook, setCanILook] = useState(false)

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={fieldId}> {label} </label>

            <div className="relative w-120">
                <Field
                    type={canILook ? "text" : "password"}
                    name={fieldName}
                    id={fieldId}
                    className="h-12 w-full rounded-xl bg-(--color-body3) dark:bg-(--color-primary-soft) shadow ps-3 pe-12"
                    placeholder={holder}
                />
                <img
                    onClick={() => setCanILook(!canILook)}
                    src={eyeLight}
                    alt=""
                    className="w-6 h-6 absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer"
                />
            </div>

            <ErrorMessage name={fieldName} className="text-red-600" component="span" />
        </div>
    )
}

export { PanelPassField }