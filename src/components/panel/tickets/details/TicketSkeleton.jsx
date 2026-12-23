import Skeleton from "react-loading-skeleton"

const bubbles = [
    { mine: false, width: "55%", height: 56 },
    { mine: true, width: "38%", height: 44 },
    { mine: true, width: "58%", height: 72 },
    { mine: false, width: "46%", height: 44 },
    { mine: true, width: "34%", height: 44 },
]

const TicketSkeleton = () => (
    <section
        aria-busy="true"
        className="flex h-[calc(100dvh-11rem)] min-h-[28rem] w-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900"
    >
        {/* header */}
        <div className="flex items-center gap-3 border-b border-black/5 px-4 py-3 dark:border-white/10">
            <Skeleton circle width={44} height={44} />
            <div className="w-40">
                <Skeleton height={14} containerClassName="block" />
                <Skeleton height={12} width="70%" containerClassName="block" />
            </div>
        </div>

        {/* messages */}
        <div className="flex flex-1 min-h-0 flex-col gap-3 overflow-hidden bg-slate-50 px-3 py-4 dark:bg-gray-950 sm:px-5">
            <div className="mx-auto mb-2 w-full max-w-md">
                <Skeleton height={64} borderRadius={16} containerClassName="block" />
            </div>

            {bubbles.map((b, i) => (
                <div key={i} className={`flex ${b.mine ? "justify-end" : "justify-start"}`}>
                    <div style={{ width: b.width }} className="max-w-sm">
                        <Skeleton height={b.height} borderRadius={16} containerClassName="block" />
                    </div>
                </div>
            ))}
        </div>

        {/* input */}
        <div className="flex items-center gap-2 border-t border-black/5 px-3 py-3 dark:border-white/10 sm:px-4">
            <div className="flex-1">
                <Skeleton height={44} borderRadius={999} containerClassName="block" />
            </div>
            <Skeleton circle width={44} height={44} />
        </div>
    </section>
)

export { TicketSkeleton }