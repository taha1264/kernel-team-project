import { UsersPicturePack } from "./UsersPicturePack"
// import handPic from "../../../../assets/pictures/panel/Hand.svg"
// import FrogPic from "../../../../assets/pictures/panel/Froge – 02.svg"
// import LadyPic from "../../../../assets/pictures/panel/Lady.svg"
// import duckPic from "../../../../assets/pictures/panel/Smeed – 02.svg"
import imageAddOcon from "../../../../assets/icons/panel/image-add-02-stroke-rounded 1.svg"
// import { useState } from "react"
import { useSelector } from "react-redux"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { addProfileImage } from "../../../../services/api/post-data/AddProfileImage"
import { getCurrentPicture } from "../../../../hooks/profile-picture/Index"
import { useTranslation } from "react-i18next"
    

const PanelEditPicture = () => {
    
    const { t, i18n } = useTranslation()

    const userInfo = useSelector((state) => state.profileInfo?.userInfo)

    const queryClient = useQueryClient()

    const {mutate , isPending , isError , error , isSuccess} = useMutation({
        mutationFn: addProfileImage,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey:["profileInfo"]
            })
        }
    })

    const handlePicture = (e) => {

        const file = e.target.files[0]

        if (!file) return

        const formData = new FormData()

        formData.append("formFile" , file)

        mutate(formData)
    }

    useEffect(() => {
        if (isPending) toast(t("panelEditPic.toast.loading"))
        else if (isSuccess) toast.success(t("panelEditPic.toast.success1"))
        else if (isError) toast.error(t("panelEditPic.toast.error") + error.message)
    }, [isPending , isError , error , isSuccess])

    return (
        <div className="w-full h-fit flex flex-wrap items-center gap-5" dir={i18n.dir()}>
            {userInfo?.userPicture?.map((item) => (
                <UsersPicturePack
                    key={item?.id}
                    picture={item}
                    isSet={item?.puctureAddress === getCurrentPicture(userInfo)}
                />
            ))}
            {/* add image */}
            <label 
                htmlFor="selectNewImage" 
                className="w-60 h-60 rounded-2xl flex flex-col items-center justify-center border-4 border-(--color-Footer) cursor-pointer"
            >
                <img src={imageAddOcon} className="" />
                <h1 className="text-lg">{t("panelEditPic.textAdd")}</h1>
                <p className="text-[15px] text-(--color-body)">{t("panelEditPic.textSizeFrame")}</p>
            </label>
            <input 
                type="file"
                id="selectNewImage" 
                accept="image/*" 
                onChange={handlePicture}
                className="hidden"
            />
            </div>
    )
}

export {PanelEditPicture}