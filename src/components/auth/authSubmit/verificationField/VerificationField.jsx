import { ErrorMessage, useFormikContext } from "formik"
import { Fragment } from "react"
import OTPInput from "react-otp-input"

const VerificationField = ({verificationField}) => {

    const {
        name,
        label
    } = verificationField

    const {values , setFieldValue} = useFormikContext()

    return (
        <Fragment>
            <label className="text-xl mr-auto"> {label} </label>
            <div dir="ltr" className="mt-[4%]">
                <OTPInput
                    value={values[name]}
                    onChange={(value) => setFieldValue(name , value)}
                    numInputs={6}
                    renderSeparator={<span></span>}
                    renderInput={(props , index) => <input 
                        {...props}
                        id={`otp-${index}`}
                        name={`otp-${name}`}
                        className='rounded-xl bg-(--color-squareFooter) mx-auto text-center shadow'
                    />}
                    inputStyle={{
                        width: "65px",
                        height: "70px"
                    }}
                />
            </div>
            <ErrorMessage name={verificationField.name} className='text-red-600' component={"span"}/>
        </Fragment>
    )
}

export {VerificationField}