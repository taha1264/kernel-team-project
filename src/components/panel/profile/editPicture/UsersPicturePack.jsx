import optionsIcon from "../../../../assets/icons/panel/more-vertical-circle-01-stroke-rounded 1.svg"
import tikIcon from "../../../../assets/icons/panel/tick-03-stroke-rounded 1.svg"
import checkmarkIcon from "../../../../assets/icons/panel/checkmark-circle-02-stroke-rounded 1.svg"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { selectProfileImage } from "../../../../services/api/post-data/AddProfileImage"
import toast from "react-hot-toast"
import { PanelDeleteProfilePic } from "./PanelDeleteProfilePic"
import { useTranslation } from "react-i18next"


const UsersPicturePack = ({picture, isSet}) => {

    const { t, i18n } = useTranslation()

    const [optionsModal, setOptionsModal] = useState(false)

    const queryClient = useQueryClient()

    const {mutate , isPending} = useMutation({
        mutationFn: selectProfileImage,
        onSuccess: (res) => {
            if (res?.success === false) {
                toast.error(res?.message || t("panelEditPic.toast.error1"))
                return
            }

            queryClient.setQueryData(["profileInfo"], (old) => {
                if (!old) return old
                return { ...old, currentPictureAddress: picture?.puctureAddress }
            })

            toast.success(t("panelEditPic.toast.success2"))
            setOptionsModal(false)

            queryClient.invalidateQueries({ queryKey: ["profileInfo"] })
        },
        onError: (error) => {
            toast.error(t("panelEditPic.toast.error") + error.message)
        },
    })

    const handleImgSelect = () => {
        if (isPending) return

        const formData = new FormData()

        formData.append("ImageId" , picture?.id)

        mutate(formData)
    }

    return (
        <div className="w-60 h-60 bg-(--color-primary2) rounded-2xl flex items-center justify-center relative" dir={i18n.dir()}>

            <div className="w-[95%] h-[95%] rounded-2xl overflow-hidden">
                <img src={picture?.puctureAddress} className="h-full mx-auto" />
            </div>

            <div className="absolute top-1.5 right-1.5 flex items-center gap-2">

                <div 
                    className="w-10 h-10 rounded-full bg-(--color-background) flex items-center relative"
                >

                    <img
                        src={optionsIcon} 
                        className="h-[75%] mx-auto cursor-pointer" 
                        onClick={() => setOptionsModal(!optionsModal)}
                    />

                    {optionsModal && <div className="bg-white w-45 rounded-2xl absolute top-10 text-[15px] py-2 px-2 flex flex-col gap-2">

                        {!isSet && 
                            <div 
                                onClick={handleImgSelect}
                                className="pb-2 border-b border-(--color-Footer) flex gap-1 items-center cursor-pointer"
                            >
                                <img src={checkmarkIcon} className="h-[90%]" />
                                {t("panelEditPic.textChoice")}
                            </div>
                        }

                        <PanelDeleteProfilePic picId={picture?.id}/>
                    </div>}
                </div>

                {isSet && 
                    <div className="w-10 h-10 rounded-full bg-(--color-done2) flex items-center">
                        <img src={tikIcon} className="h-[75%] mx-auto" />
                    </div>
                }
            </div>
        </div>
    )
}

export {UsersPicturePack}