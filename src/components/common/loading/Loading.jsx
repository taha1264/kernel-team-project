import Skeleton from "react-loading-skeleton"

/*
 * Loading
 * CardsLoading
 * PeopleLoading
 * SmallLoading
 */

const Loading = ({ lines = 4, hero = true, className = "" }) => (
    <div aria-busy="true" className={`w-full max-w-4xl mx-auto my-10 px-4 ${className}`}>
        {hero && <Skeleton height={180} borderRadius={16} className="mb-4" />}
        <Skeleton count={lines} height={18} className="mb-2" />
    </div>
)

const CardsLoading = ({ count = 6 }) => (
    <div aria-busy="true" className="w-full my-6 flex flex-wrap justify-center gap-5">
        {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="w-72 max-w-full rounded-2xl p-3 bg-white dark:bg-[#29292a]">
                <Skeleton height={150} borderRadius={14} />
                <Skeleton width="70%" className="mt-3" />
                <Skeleton count={2} />
                <div className="flex justify-between mt-2">
                    <div><Skeleton width={70} /></div>
                    <div><Skeleton width={40} /></div>
                </div>
            </div>
        ))}
    </div>
)

const PeopleLoading = ({ count = 3 }) => (
    <div aria-busy="true" className="w-full my-10 flex flex-wrap justify-center gap-12">
        {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="w-40 flex flex-col items-center">
                <Skeleton circle width={120} height={120} />
                <Skeleton width={110} className="mt-3" />
                <Skeleton width={70} />
            </div>
        ))}
    </div>
)

const SmallLoading = ({ size = 32, className = "" }) => (
    <div aria-busy="true" className={`flex justify-center ${className}`}>
        <Skeleton circle width={size} height={size} />
    </div>
)

export { Loading, CardsLoading, PeopleLoading, SmallLoading }
