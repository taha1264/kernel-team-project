import { useTranslation } from "react-i18next"
import { GB, IR } from "country-flag-icons/react/1x1"

const LanguageSwitcher = () => {

    const { i18n } = useTranslation()

    const isFa = i18n.resolvedLanguage === "fa"

    const handleChange = () => {
        i18n.changeLanguage(isFa ? "en" : "fa")
    }

    return (
        <button
            onClick={handleChange}
            type="button"
            title={isFa ? "English" : "فارسی"}
            className="
                w-12 h-12 rounded-full
                shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
                dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff]
                flex justify-center items-center
                cursor-pointer transition-all
            "
        >
            <span className="w-9 h-9 rounded-full overflow-hidden block">
                {isFa ?
                    <GB className="w-full h-full" /> :
                    <IR className="w-full h-full" />
                }
            </span>
        </button>
    )
}

export {LanguageSwitcher}