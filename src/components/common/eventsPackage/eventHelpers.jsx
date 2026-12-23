export const getEventStatus = (beginDate) => {
    const now = new Date()
    now.setHours(0, 0, 0, 0)

    const start = new Date(beginDate)
    start.setHours(0, 0, 0, 0)

    if (now < start) return "upcoming"
    if (now.getTime() === start.getTime()) return "live"
    return "finished"
}

export const eventStatusBg = {
    live: "bg-(--color-primary)",
    upcoming: "bg-(--color-accountStatus)",
    finished: "bg-(--color-body2)",
}

const typeKeys = { "حضوری": "inPerson", "آنلاین": "online" }

export const getTypeLabel = (t, typeName) =>
    typeKeys[typeName] ? t(`events.type.${typeKeys[typeName]}`) : typeName