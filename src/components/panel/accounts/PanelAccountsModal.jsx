import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import closeIcon from "../../../assets/icons/panel/FavCourse-FavNews/cancel-01-stroke-rounded 1.svg"
import { Loading } from "../../common/loading/Loading"
import { getMyAccounts } from "../../../services/api/get-data/GetMyAccounts"
import { PanelAccountCard } from "./PanelAccountCard"
import { PanelAddAccountForm } from "./PanelAddAccountForm"
import { useTranslation } from "react-i18next"

const addBtn = `
    h-11 px-5 rounded-xl
    bg-(--color-primary) hover:bg-(--color-boxHeaderAccount)
    text-white text-[15px] cursor-pointer
    flex items-center justify-center gap-2
    transition-colors shadow
`

const PanelAccountsModal = ({showModal , setShowModal}) => {

    const { t, i18n } = useTranslation()

    const navigate = useNavigate()

    const [showForm, setShowForm] = useState(false)

    const { data, isPending, isError } = useQuery({
        queryKey: ["myAccounts"],
        queryFn: getMyAccounts,
        enabled: showModal,
    })

    console.log(data)

    const accounts = Array.isArray(data) ? data : (data?.accounts ?? data?.data ?? data?.result ?? [])

    const handleClose = () => {
        setShowModal(false)
        setShowForm(false)
    }

    const handleNewAccount = () => {
    sessionStorage.setItem("addingAccount" , "true")
    handleClose()
    navigate("/auth/register")
    }

    return (
        <div
            className={`
                fixed inset-0 z-60
                flex items-center justify-center p-3
                bg-black/50 transition-all duration-300
                ${showModal ? "opacity-100 visible" : "opacity-0 invisible"}
            `}
            onClick={handleClose}
            dir={i18n.dir()}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="
                    w-full max-w-xl p-6
                    bg-white dark:bg-gray-900
                    shadow-[0_0_30px_#777] rounded-2xl
                    flex flex-col gap-5
                "
                dir="rtl"
            >

                {/* header */}
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl">
                        {showForm ? t("panelAccount.header.text1") : t("panelAccount.header.text2") }
                    </h2>

                    <button
                        onClick={handleClose}
                        className="
                            w-9 h-9 rounded-full cursor-pointer
                            hover:bg-(--color-background3) transition-colors
                            flex items-center justify-center
                        "
                        type="button"
                    >
                        <img src={closeIcon} className="w-5" />
                    </button>
                </div>

                {showForm ? (
                    <PanelAddAccountForm handleBack={() => setShowForm(false)} />
                ) : (
                    <>
                        {/* accounts */}
                        <div className="max-h-80 overflow-y-auto flex flex-col gap-3">
                            {isPending ? (
                                <Loading hero={false} lines={3} />
                            ) : isError ? (
                                <p className="text-xl text-(--color-danger) mx-auto my-6 w-fit">{t("panelAccount.accounts.error1")} </p>
                            ) : accounts.length === 0 ? (
                                <p className="text-(--color-body) mx-auto my-6 w-fit">{t("panelAccount.accounts.error2")}</p>
                            ) : (
                                accounts.map((account) => (
                                    <PanelAccountCard key={account.id} account={account} handleClose={handleClose} />
                                ))
                            )}
                        </div>

                        {/* buttons */}
                        <div className="flex flex-wrap items-center gap-3">
                            <button onClick={handleNewAccount} className={addBtn} type="button">
                                <span className="text-xl">+</span>
                                {t("panelAccount.buttons.text1")}
                            </button>

                            <button onClick={() => setShowForm(true)} className={addBtn} type="button">
                                <span className="text-xl">+</span>
                                {t("panelAccount.buttons.text2")}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export {PanelAccountsModal}