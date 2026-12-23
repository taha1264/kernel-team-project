import { PanelRight } from "./right/PanelRight"
import { PanelLeft } from "./left/PanelLeft"
import { PanelBottomNav } from "./bottom/PanelBottomNav"
import { useTranslation } from "react-i18next"

const PanelLayout = () => {

    const { i18n } = useTranslation()

    return (
        <>
            <div className="w-[94%] lg:w-[97%] mt-3 lg:mt-5 mx-auto flex gap-5 pb-24 lg:pb-5" dir={i18n.dir()}>

                {/* right */}
                <PanelRight />

                {/* left */}
                <PanelLeft />
            </div>

            {/* bottom */}
            <PanelBottomNav />
        </>
    )
}

export {PanelLayout}