import { useNavigate } from "react-router-dom"
// import panelPic from "../../../../assets/pictures/home/Frame.svg"
import { getItem } from "../../../../hooks/local-storage/index";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next"
import { LandingPanelPreview } from "./LandingPanelPreview"
const LandingStudentPanel = () => {

    const { t } = useTranslation()

    const navigate = useNavigate()

    const token = getItem("token");

    const handlePanel = () => {
        if (token) {
            navigate("/panel/dashboard")
        }
        else {
            toast(t("homeSiteInfo.studentPanel.loginRequired"))
        }
    }

    return (
        <div 
            onClick={handlePanel}
            className="w-150 h-82 border-2 border-[#E4E4E4] rounded-4xl relative overflow-hidden cursor-pointer"
        >

            <div className="w-[90%] mx-auto mt-5">
                <h1 className="text-3xl font-bold">
                    {t("homeSiteInfo.studentPanel.title")}
                </h1>

                <div className="w-[40%] h-fit text-wrap mt-5 text-[#272727] dark:text-[#eee]">
                    {t("homeSiteInfo.studentPanel.description")}
                </div>
            </div>

            <LandingPanelPreview />
        </div>
    )
}

export {LandingStudentPanel}