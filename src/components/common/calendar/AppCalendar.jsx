import { useState } from "react"
import { useTranslation } from "react-i18next"

const addDays = (date, days) => {
    const next = new Date(date)
    next.setDate(next.getDate() + days)
    return next
}

const toKey = (date) => date.toLocaleDateString("en-CA")

const AppCalendar = ({ events = [], onEventClick }) => {

    const { i18n } = useTranslation()
    const isFa = i18n.resolvedLanguage === "fa"
    const text = isFa
        ? { prev: "قبلی", today: "امروز", next: "بعدی", month: "ماه", week: "هفته", day: "روز", empty: "موردی نیست" }
        : { prev: "Prev", today: "Today", next: "Next", month: "Month", week: "Week", day: "Day", empty: "Nothing here" }

    const [view, setView] = useState("month")
    const [current, setCurrent] = useState(() => new Date(new Date().setHours(12, 0, 0, 0)))

    const locale = isFa ? "fa-IR-u-ca-persian" : "en-US-u-ca-gregory"
    const format = (date, options) => new Intl.DateTimeFormat(locale, options).format(date)
    const dayOfMonth = (date) =>
        Number(new Intl.DateTimeFormat(isFa ? "en-US-u-ca-persian" : "en-US-u-ca-gregory", { day: "numeric" }).format(date))

    const column = (date) => (date.getDay() + (isFa ? 1 : 0)) % 7
    const startOfMonth = (date) => addDays(date, 1 - dayOfMonth(date))
    const startOfWeek = (date) => addDays(date, -column(date))

    const monthStart = startOfMonth(current)
    const monthLength = dayOfMonth(addDays(startOfMonth(addDays(monthStart, 32)), -1))
    const monthDays = Array.from({ length: monthLength }, (_, i) => addDays(monthStart, i))
    const weekDays = Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(current), i))

    const move = (step) => {
        if (view === "day") return setCurrent(addDays(current, step))
        if (view === "week") return setCurrent(addDays(current, step * 7))
        setCurrent(step > 0 ? startOfMonth(addDays(monthStart, 32)) : addDays(monthStart, -1))
    }

    const eventsOf = (date) => events.filter((event) => event.date === toKey(date))
    const isToday = (date) => toKey(date) === toKey(new Date())

    const openDay = (date) => {
        setCurrent(date)
        setView("day")
    }

    const button = (active) =>
        `px-3 py-1 rounded-lg border text-sm cursor-pointer ${active
            ? "bg-(--color-primary) border-(--color-primary) text-white"
            : "border-gray-300 dark:border-gray-700"}`

    return (
        <div dir={i18n.dir()} className="w-full rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden">

            {/* header */}
            <div className="p-3 flex flex-col lg:flex-row items-center justify-between gap-3 bg-gray-50 dark:bg-gray-800">
                <h2 className="text-lg font-bold">
                    {format(current, view === "day" ? { day: "numeric", month: "long", year: "numeric" } : { month: "long", year: "numeric" })}
                </h2>
                <div className="flex gap-2">
                    <button type="button" className={button()} onClick={() => move(-1)}>{text.prev}</button>
                    <button type="button" className={button(true)} onClick={() => setCurrent(new Date(new Date().setHours(12, 0, 0, 0)))}>{text.today}</button>
                    <button type="button" className={button()} onClick={() => move(1)}>{text.next}</button>
                </div>
                <div className="flex gap-2">
                    {["month", "week", "day"].map((name) => (
                        <button key={name} type="button" className={button(view === name)} onClick={() => setView(name)}>{text[name]}</button>
                    ))}
                </div>
            </div>

            {view === "month" ? (
                <div className="grid grid-cols-7">
                    {weekDays.map((date) => (
                        <div key={toKey(date)} className="py-2 text-center text-[11px] lg:text-sm font-bold border-t border-gray-200 dark:border-gray-700 truncate">
                            {format(date, { weekday: isFa ? "long" : "short" })}
                        </div>
                    ))}

                    {Array.from({ length: column(monthStart) }, (_, i) => (
                        <div key={i} className="border-t border-e border-gray-200 dark:border-gray-700" />
                    ))}

                    {monthDays.map((date) => (
                        <div key={toKey(date)} onClick={() => openDay(date)} className="min-h-16 lg:min-h-24 min-w-0 p-1 flex flex-col gap-1 border-t border-e border-gray-200 dark:border-gray-700 cursor-pointer">
                            <span className={`text-xs w-6 h-6 flex items-center justify-center rounded-full ${isToday(date) ? "bg-(--color-primary) text-white" : ""}`}>
                                {format(date, { day: "numeric" })}
                            </span>
                            {eventsOf(date).map((event) => (
                                <span
                                    key={event.id}
                                    title={event.title}
                                    onClick={(e) => { e.stopPropagation(); onEventClick?.(event) }}
                                    className="block truncate rounded px-1 text-[10px] lg:text-xs text-white"
                                    style={{ backgroundColor: event.color }}
                                >
                                    {event.title}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col">
                    {(view === "week" ? weekDays : [current]).map((date) => (
                        <div key={toKey(date)} className="p-3 flex flex-col gap-2 border-t border-gray-200 dark:border-gray-700">
                            <span className={`text-sm font-bold ${isToday(date) ? "text-(--color-primary)" : ""}`}>
                                {format(date, { weekday: "long", day: "numeric", month: "long" })}
                            </span>
                            {eventsOf(date).length === 0 && <span className="text-xs text-gray-400">{text.empty}</span>}
                            {eventsOf(date).map((event) => (
                                <button
                                    key={event.id}
                                    type="button"
                                    onClick={() => onEventClick?.(event)}
                                    className="w-full rounded-lg px-3 py-2 text-start text-sm text-white cursor-pointer"
                                    style={{ backgroundColor: event.color }}
                                >
                                    {event.title}
                                    {event.startTime && <span className="block text-xs opacity-80" dir="ltr">{event.startTime} - {event.endTime}</span>}
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export { AppCalendar }