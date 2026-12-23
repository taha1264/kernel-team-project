import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import userIcon from "../../../assets/icons/panel/user-circle-svgrepo-com.svg"
import { setItem } from "../../../hooks/local-storage/index"
import { getCurrentPicture } from "../../../hooks/profile-picture/Index"
import { activeAccount, removeAccount } from "../../../services/api/patch-data/MultiAccount"
import { useTranslation } from "react-i18next"

const PanelAccountCard = ({account, handleClose}) => {

    const { t, i18n } = useTranslation()

    const { id, fName, lName, gmail, phoneNumber, isActive } = account

    const queryClient = useQueryClient()

    const handleNewToken = (res) => {
        if (res?.token) setItem("token", res.token)
        queryClient.invalidateQueries()
    }

    const activeMutation = useMutation({
        mutationFn: activeAccount,
        onSuccess: (res) => {
            toast.success(t("panelAccount.toast.success"))
            handleNewToken(res)
            handleClose()
        },
        onError: (error) => {
            toast.error(t("panelAccount.toast.error") + error.message)
        },
    })

    const removeMutation = useMutation({
        mutationFn: removeAccount,
        onSuccess: (res) => {
            toast.success(t("panelAccount.toast.success1"))
            handleNewToken(res)
        },
        onError: (error) => {
            toast.error(t("panelAccount.toast.error") + error.message)
        },
    })

    const handleActive = () => {
        if (activeMutation.isPending) return
        if (isActive) {
            handleClose()
            return
        }
        activeMutation.mutate(id)
    }

    const handleRemove = (e) => {
        e.stopPropagation()
        removeMutation.mutate(id)
    }

    return (
        <div
            onClick={handleActive}
            className={`
                w-full p-3 rounded-xl border
                flex items-center gap-3 transition-colors
                ${isActive ?
                    "border-(--color-primary) bg-(--color-primary-soft)" :
                    "border-(--color-Footer) hover:bg-(--color-background3) dark:hover:bg-gray-800 cursor-pointer"
                }
                ${activeMutation.isPending ? "opacity-60" : ""}
            `}
            dir={i18n.dir()}
        >

            {/* picture */}
            <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden bg-(--color-primary)">
                <img
                    src={getCurrentPicture(account) ?? userIcon}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* info */}
            <div className="flex-1 min-w-0 flex flex-col text-sm">

                <div className="flex items-center gap-2">
                    <span className="truncate text-base font-semibold">
                        {fName ?? t("panelAccount.textInfo")} {lName}
                    </span>

                    {isActive && (
                        <span className="shrink-0 px-2 py-0.5 rounded-full bg-(--color-confirmation) text-(--color-done2) text-xs">
                            {t("panelAccount.textActive")}
                        </span>
                    )}
                </div>

                <span className="truncate text-(--color-body)">{gmail}</span>
                <span className="truncate text-(--color-body)">{phoneNumber}</span>
            </div>

            {/* remove */}
            <button
                onClick={handleRemove}
                disabled={removeMutation.isPending}
                className="
                    w-8 h-8 shrink-0 rounded-full
                    text-(--color-danger) cursor-pointer
                    hover:bg-(--color-danger) hover:text-white transition-colors
                "
                type="button"
            >
                ✕
            </button>
        </div>
    )
}

export {PanelAccountCard}