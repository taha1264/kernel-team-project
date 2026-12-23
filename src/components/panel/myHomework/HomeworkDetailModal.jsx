import { useTranslation } from "react-i18next"

const HomeworkDetailModal = ({ homework, date, handleClose }) => {

    const { t, i18n } = useTranslation()

    const { hwTitle, hwDescribe, groupName } = homework

    const fields = [
        { label: t("PanelMyHomework.detail.title"), value: hwTitle },
        { label: t("PanelMyHomework.detail.description"), value: hwDescribe },
        { label: t("PanelMyHomework.detail.group"), value: groupName },
        { label: t("PanelMyHomework.detail.date"), value: date },
    ]

    return (
        <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={handleClose}
        >
            <div
                className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl p-6 flex flex-col"
                dir={i18n.dir()}
                onClick={(e) => e.stopPropagation()}
            >
                {fields.map((item) => (
                    <div key={item.label} className="py-3 border-b border-(--color-background2) last:border-b-0">
                        <p className="text-sm text-(--color-body)">{item.label}</p>
                        <p className="mt-1 font-semibold break-words">{item.value}</p>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 w-fit px-6 h-10 rounded-full border border-(--color-body) text-(--color-body) cursor-pointer"
                >
                    {t("common.cancel")}
                </button>
            </div>
        </div>
    )
}

export { HomeworkDetailModal }