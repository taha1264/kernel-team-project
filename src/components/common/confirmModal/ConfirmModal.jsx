import { useTranslation } from "react-i18next"

const ConfirmModal = (props) => {

    const { t } = useTranslation()

    const {
        exitBlocker = undefined ,
        showModal = undefined ,
        handleConfirm ,
        handleCancel ,
        icon , 
        question , 
        note , 
        buttonsNote
    } = props

    return (
        <div 
            className={`
                fixed left-1/2 
                -translate-x-1/2 translate-y-1/2
                ${exitBlocker?.state === "blocked" ? "bottom-1/2" : showModal ? "bottom-1/2" : "-bottom-1/2"}
                w-[min(25rem,calc(100vw-1.5rem))] h-90 transition-all duration-500
                bg-white shadow-[0_0_30px_#777] p-9 
                flex flex-col items-center justify-between 
                z-50 rounded-2xl text-center
            `}
        >
            {/* icon */}
            <div className="w-18 h-18 rounded-full bg-(--color-background3) shadow flex items-center justify-center">
                <img src={icon} className="w-[60%]" />
            </div>

            {/* question */}
            <h1 className="text-2xl font-semibold">
                {question}
            </h1>

            {/* note */}
            <p className="text-(--color-body)">
                {note}
            </p>

            {/* buttons */}
            <div className="flex items-center justify-between text-2xl w-full">

                <button 
                    onClick={handleConfirm}
                    className="
                        py-4 px-6 rounded-4xl 
                        bg-(--color-danger) hover:bg-(--color-danger2) 
                        text-white cursor-pointer 
                        transition-colors shadow
                    " 
                    type="button"
                >
                    {buttonsNote}
                </button>

                <button 
                    onClick={handleCancel}
                    className="
                        py-4 px-6 rounded-4xl 
                        bg-(--color-background3) hover:bg-(--color-body3) 
                        cursor-pointer 
                        transition-colors shadow
                    " type="button"
                >
                    {t("common.cancel")}
                </button>
            </div>
        </div>
    )
}

export {ConfirmModal}