const ALLOWED_TAGS = ["B", "I", "U", "A", "BR", "MARK", "CODE", "STRONG", "EM"]

const headerSizes = { 1: "text-xl", 2: "text-lg", 3: "text-base" }

const sanitize = (html) => {
    const doc = new DOMParser().parseFromString(`<div>${String(html ?? "")}</div>`, "text/html")
    const root = doc.body.firstChild

    root.querySelectorAll("*").forEach((el) => {
        if (!ALLOWED_TAGS.includes(el.tagName)) {
            el.replaceWith(...el.childNodes)
            return
        }

        ;[...el.attributes].forEach((attr) => {
            const isSafeLink = el.tagName === "A" && attr.name === "href" && !/^\s*javascript:/i.test(attr.value)
            if (!isSafeLink) el.removeAttribute(attr.name)
        })

        if (el.tagName === "A") el.setAttribute("rel", "noreferrer noopener")
    })

    return root.innerHTML
}

const parseDescription = (raw) => {
    if (!raw) return null
    if (typeof raw === "object") return raw

    try {
        const parsed = JSON.parse(raw)
        return typeof parsed === "string" ? JSON.parse(parsed) : parsed
    } catch {
        return null
    }
}

const Html = ({ html, as: Tag = "span", ...rest }) => (
    <Tag {...rest} dangerouslySetInnerHTML={{ __html: sanitize(html) }} />
)

const renderBlock = (block, index) => {
    const data = block?.data ?? {}

    switch (block?.type) {
        case "header": {
            const level = Math.min(Math.max(data.level || 2, 1), 6)
            return <Html key={index} as={`h${level}`} dir="auto" className={`mt-3 font-bold ${headerSizes[level] || "text-sm"}`} html={data.text} />
        }

        case "paragraph":
            return <Html key={index} as="p" dir="auto" html={data.text} />

        case "list": {
            const ListTag = data.style === "ordered" ? "ol" : "ul"
            const listStyle = data.style === "ordered" ? "list-decimal" : "list-disc"

            return (
                <ListTag key={index} dir="auto" className={`${listStyle} ps-6 flex flex-col gap-1`}>
                    {(data.items || []).map((item, i) => (
                        <Html key={i} as="li" html={typeof item === "string" ? item : item?.content} />
                    ))}
                </ListTag>
            )
        }

        default:
            return data.text ? <Html key={index} as="p" dir="auto" html={data.text} /> : null
    }
}

export const DescriptionBlocks = ({ value }) => {
    const parsed = parseDescription(value)

    if (parsed?.blocks?.length) {
        return <div className="flex flex-col gap-3">{parsed.blocks.map(renderBlock)}</div>
    }

    if (typeof value === "string" && value.trim() && !parsed) return <p>{value}</p>

    return null
}

export default DescriptionBlocks