import { Fragment, useEffect } from "react"
import { ListsPagination } from "../../../../common/pagination/ListsPagination"
import { useDispatch, useSelector } from "react-redux"
import { setPageNumber } from "../../../../../hooks/redux/PaginationSlice"

const EventsPagination = () => {

    const dispatch = useDispatch()

    const totalPages = useSelector((state) => state.pagination.totalPages)

    const pageNumber = useSelector((state) => state.pagination.pageNumber)

    const eventFilter = useSelector((state) => state.eventFilter)

    const handlePageClick = (event) => {
        dispatch(setPageNumber(event.selected + 1))

        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    };

    useEffect(() => {
        dispatch(setPageNumber(1))
    }, [eventFilter , dispatch])

    return (
        <Fragment>
            {totalPages > 0 && <div>
                <ListsPagination
                    handlePageClick={handlePageClick}
                    pageCount={totalPages}
                    forcePage={pageNumber - 1}
                />
            </div>}
        </Fragment>
    )
}

export {EventsPagination}