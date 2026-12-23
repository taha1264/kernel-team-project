import { useEffect } from "react"
import { useIsFetching, useIsMutating } from "@tanstack/react-query"
import NProgress from "nprogress"
import "nprogress/nprogress.css"

NProgress.configure({ showSpinner: false, trickleSpeed: 150, minimum: 0.15 })

const TopLoader = () => {
    const busy = useIsFetching() + useIsMutating() > 0

    useEffect(() => {
        if (!busy) {
            NProgress.done()
            return
        }
        const timer = setTimeout(() => NProgress.start(), 150)
        return () => clearTimeout(timer)
    }, [busy])

    return null
}

export { TopLoader }
