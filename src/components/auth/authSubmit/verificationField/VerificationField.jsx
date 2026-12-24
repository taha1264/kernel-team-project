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
            <label className="text-sm md:text-xl font-bold md:font-normal"> {label} </label>
            <div dir="ltr" className="mt-[4%]">
                <OTPInput
                    value={values[name]}
                    onChange={(value) => setFieldValue(name , value)}
                    numInputs={6}
                    containerStyle={{ justifyContent: "center", gap: "2%" }}
                    renderInput={(props , index) => <input 
                        {...props}
                        id={`otp-${index}`}
                        name={`otp-${name}`}
                        className='rounded-xl min-w-0 bg-(--color-squareFooter) text-center text-xl shadow'
                    />}
                    inputStyle={{
                        width: "100%",
                        maxWidth: "65px",
                        height: "70px"
                    }}
                />
            </div>
            <ErrorMessage name={verificationField.name} className='text-red-600' component={"span"}/>
        </Fragment>
    )
}

export {VerificationField}