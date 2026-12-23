import { useState } from "react"
import searchIcon from "../../../../assets/icons/courses/filter/search-01-stroke-rounded 1.svg"
import { useTranslation } from "react-i18next"

const PanelSearchFilter = ({label ,handleSearchValue}) => {

    const { t, i18n } = useTranslation()

    const [value, setValue] = useState("")

    return (
        <div className="w-full" dir={i18n.dir()}>
            <label htmlFor="panelSearchBox" className="flex items-center gap-2">
                <img src={searchIcon} className="w-5" />
                {label}
            </label>

            <div className="relative mt-2">
                <input 
                    type="search" 
                    name="searchQuery" 
                    id="panelSearchBox" 
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearchValue(value)}
                    placeholder={t("panelLayout.textSearch")}
                    className="
                        bg-(--color-squareFooter) dark:bg-(--color-squareFooter2) 
                        w-full h-12 rounded-2xl indent-5 text-[15px] pl-14 text-(--color-heading)
                    "
                />

                <button 
                    type="button"
                    onClick={() => handleSearchValue(value)}
                    className="
                        w-10 h-10 rounded-xl 
                        bg-(--color-primary)
                        absolute left-1 top-1 
                        flex items-center justify-center 
                        cursor-pointer
                    "
                >
                    <img src={searchIcon} className="w-[55%] brightness-0 invert" />
                </button>
            </div>
        </div>
    )
}

export {PanelSearchFilter}