import { SmallLoading } from "../../../../common/loading/Loading"
import { Link } from "react-router-dom"
import { DarkModeBtn } from "./DarkModeBtn"
import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../../../../../services/api/get-data/GetProfileInfo";
import { useEffect } from "react";
import toast from "react-hot-toast";
import userIcon from "../../../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { setUserInfo } from "../../../../../hooks/redux/ProfileInfoSlice";
import { getCurrentPicture } from "../../../../../hooks/profile-picture/Index";
import { getItem } from "../../../../../hooks/local-storage";

const AuthAndDark = ({parentStyle}) => {

    const dispatch = useDispatch()

    const { t } = useTranslation()

    const token = getItem("token");

    const {data , isPending , isError , } = useQuery({
        queryKey:["profileInfo"],
        queryFn:getProfileInfo,
        enabled: token ? true : false
    })

    useEffect(() => {
        if (isError && token) toast.error("خطایی در دریافت اطلاعات رخ داده است")
        if (data?.id) dispatch(setUserInfo(data))
    }, [isError , data , token , dispatch])

    return (
        <div className={parentStyle}>

            {/* dark mode */}
            <DarkModeBtn />

            {/* link to auth */}
            <Link 
                to={token ? "/panel/dashboard" : "/auth"} 
                className={`
                    bg-(--color-primary) hover:bg-(--color-PartCard) 
                    transition-colors ${token ? "w-12 h-12 overflow-hidden rounded-full" : "py-3 px-5 rounded-4xl" }
                    shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
                    dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff] 
                    text-[#FEFDFF] flex justify-center items-center
                `}
            >
                {!token ? 
                    t("auth.loginOrRegister") :
                    isPending ? 
                    <SmallLoading size={20} /> : 
                    <img src={getCurrentPicture(data) ?? userIcon} className="h-full" />
                }
            </Link>
        </div>
    )
}

export {AuthAndDark}