import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import LanguageDetector from "i18next-browser-languagedetector"

const modules = import.meta.glob("./locales/*/*.json", { eager: true, import: "default" })

const resources = {}

for (const [path, content] of Object.entries(modules)) {
    const [, lng, section] = path.match(/\.\/locales\/(.+)\/(.+)\.json$/)
    resources[lng] ??= { translation: {} }
    resources[lng].translation[section] = content
}

i18n.on("languageChanged", (lng) => {
    document.documentElement.lang = lng
})

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        supportedLngs: ["fa", "en"],
        fallbackLng: "fa",
        detection: {
            order: ["localStorage"],
            caches: ["localStorage"],
        },
        interpolation: { escapeValue: false },
    })

export default i18n