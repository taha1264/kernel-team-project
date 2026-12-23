import { Fragment, useState } from "react"
import { ContactUsHeader } from "./header/ContactUsHeader"
import locationIcon from "../../../assets/icons/contactUs/SVG.svg"
import phoneIcon from "../../../assets/icons/contactUs/SVG(1).svg"
import mailIcon from "../../../assets/icons/contactUs/SVG(2).svg"
import { ContactUsSubmitMessage } from "./submitMessage/ContactUsSubmitMessage"
import { LocationPicker } from "../../common/locationPicker/LocationPicker"
import { useTranslation } from "react-i18next"

const ContactUs = () => {

    const { t, i18n } = useTranslation()

    const [coordinates] = useState([36.597748 , 53.064316])

    return (
        <Fragment>

            <ContactUsHeader />

            {/* content */}
            <div className="flex md:flex-row flex-col justify-center gap-10 p-10 w-full" dir={i18n.dir()}>

                {/* right */}
                <div className="md:w-135 w-full flex flex-col gap-3">

                    {/* location */}
                    <div className="flex items-center gap-4 text-shadow-lg">
                        <div className="w-10 h-10 rounded-full bg-(--color-primary) shadow flex items-center justify-center">
                            <img src={locationIcon} className="w-[60%]" />
                        </div>
                        {t("contactUs.info.address")}
                    </div>

                    {/* phone */}
                    <div className="flex items-center gap-4 text-shadow-lg">
                        <div className="w-10 h-10 rounded-full bg-(--color-primary) shadow flex items-center justify-center">
                            <img src={phoneIcon} className="w-[60%]" />
                        </div>
                        0989332965018
                    </div>

                    {/* mail */}
                    <div className="flex items-center gap-4 text-shadow-lg">
                        <div className="w-10 h-10 rounded-full bg-(--color-primary) shadow flex items-center justify-center">
                            <img src={mailIcon} className="w-[60%]" />
                        </div>
                        info@gmail.com
                    </div>
                </div>

                {/* left */}
                <div className="md:w-195 w-full">
                    <ContactUsSubmitMessage />
                </div>
            </div>

            {/* map */}
            <div className="p-10 mx-auto xl:w-380 w-full">
                <LocationPicker isAbsolute={true} coordinates={coordinates}/>
            </div>
        </Fragment>
    )
}

export {ContactUs}