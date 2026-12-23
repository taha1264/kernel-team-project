import { useMutation, useQueryClient } from "@tanstack/react-query"
import deleteIcon from "../../../../assets/icons/panel/delete-02-stroke-rounded 1.svg"
import { deleteUserImage } from "../../../../services/api/delete-data/DeleteUserImage"
import { useEffect } from "react"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"

const PanelDeleteProfilePic = ({picId}) => {

    const { t, i18n } = useTranslation()

    const queryClient = useQueryClient()
    
        const {mutate , isPending , isError , error , isSuccess} = useMutation({
            mutationFn: deleteUserImage,
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey:["profileInfo"]
                })
            }
        })
    
        const handleImgDelete = () => {
            const formData = new FormData()
    
            formData.append("DeleteEntityId" , picId)
    
            mutate(formData)
        }


    useEffect(() => {
        if (isPending) toast(t("panelEditPic.toast.loading"))
        else if (isSuccess) toast.success(t("panelEditPic.toast.success"))
        else if (isError) toast.error(t("panelEditPic.toast.error") + error.message)
    }, [isPending , isError , error , isSuccess])

    return (
        <div 
            onClick={handleImgDelete}
            className="text-(--color-danger) flex gap-1 items-center cursor-pointer"
            dir={i18n.dir()}
        >
            <img src={deleteIcon} className="h-[90%]" />
            {t("panelEditPic.textDelete")}
        </div>
    )
}

export {PanelDeleteProfilePic}