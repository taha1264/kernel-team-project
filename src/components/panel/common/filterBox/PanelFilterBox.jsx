import { useState } from "react"
import { useTranslation } from "react-i18next"

const PanelFilterBox = ({title, children}) => {

    const { t } = useTranslation()

    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <div className="flex items-center justify-between mb-5 lg:mb-8">
                <div className="text-2xl lg:text-3xl">
                    {title}
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="lg:hidden h-9 px-5 rounded-full bg-(--color-primary) text-white text-sm cursor-pointer"
                >
                    {t("panelFilterBox.filter")}
                </button>
            </div>

            {isOpen && (
                <div
                    className="fixed inset-0 z-[55] bg-black/40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            <div
                className={`
                    ${isOpen ? "flex" : "hidden"} flex-col gap-4
                    fixed bottom-0 inset-x-0 z-[60] p-5 rounded-t-3xl bg-white dark:bg-gray-900
                    lg:static lg:z-auto lg:flex lg:flex-row lg:flex-wrap lg:items-end lg:gap-5
                    lg:p-0 lg:rounded-none lg:bg-transparent lg:dark:bg-transparent
                `}
            >
                <div className="flex items-center justify-between lg:hidden">
                    <span className="text-lg font-semibold">{t("panelFilterBox.filter")}</span>

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="text-red-500 text-sm cursor-pointer"
                    >
                        ✕ {t("panelFilterBox.close")}
                    </button>
                </div>

                {children}

                <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="lg:hidden h-12 rounded-2xl bg-(--color-primary) text-white cursor-pointer"
                >
                    {t("panelFilterBox.apply")}
                </button>
            </div>
        </>
    )
}

export {PanelFilterBox}