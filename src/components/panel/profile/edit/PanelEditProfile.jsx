import { useSelector } from "react-redux"
import { PanelEditSubmit } from "./editSubmit/PanelEditSubmit"
import { PanelEditProcess } from "./process/PanelEditProcess"

const PanelEditProfile = () => {

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    return (
        <div className="w-full h-fit flex flex-col gap-8 md:flex-row md:justify-between">

            {/* right */}
            <div className="w-full md:w-[70%] h-fit">
                {userInfo && <PanelEditSubmit userInfo={userInfo} />}
            </div>

            {/* left */}
            {userInfo && <PanelEditProcess userInfo={userInfo?.profileCompletionPercentage} />}
        </div>
    )
}

export {PanelEditProfile}