import { useTranslation } from "react-i18next"

const people = [
    ["محمد طاها باقری", "Mohammad Taha Bagheri", "Taha_sari"],
    ["محمد حسنی", "Mohammad Hasani", "MR_1892"],
    ["ملیکا موسوی", "Melika Mousavi", "melikms17"],
]

const AboutTeam = () => {
    const { i18n } = useTranslation()
    const isFa = i18n.resolvedLanguage === "fa"

    return (
        <div className="my-30" dir={i18n.dir()}>
            <h1 className="text-4xl font-bold text-center">{isFa ? "سازندگان" : "Creators"}</h1>
            <div className="my-12 flex flex-wrap justify-center gap-5">
                {people.map(([fa, en, id]) => (
                    <div key={id} className="w-72 p-6 rounded-2xl shadow bg-white dark:bg-gray-900 flex flex-col items-center gap-3">
                        <span className="text-xl font-bold">{isFa ? fa : en}</span>
                        <a href={"https://t.me/" + id} target="_blank" rel="noreferrer" dir="ltr" className="text-[#3772FF]">@{id}</a>
                    </div>
                ))}
            </div>
        </div>
    )
}

export { AboutTeam }