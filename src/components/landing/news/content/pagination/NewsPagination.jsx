import { Fragment, useEffect } from "react"
import { ListsPagination } from "../../../../common/pagination/ListsPagination"
import { useDispatch, useSelector } from "react-redux"
import { setPageNumber } from "../../../../../hooks/redux/PaginationSlice"

const NewsPagination = () => {

    const dispatch = useDispatch()

    const totalPages = useSelector((state) => state.pagination.totalPages)

    const courseFilter = useSelector((state) => state.courseFilter)

    const handlePageClick = (event) => {
        dispatch(setPageNumber(event.selected + 1))
        console.log(totalPages) 

        document.getElementById("coursesWrapper")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    };

    useEffect(() => {
        dispatch(setPageNumber(1))
    }, [courseFilter , dispatch])
    

    return (
        <Fragment>
            {totalPages !== 0 && <div>
                <ListsPagination
                    handlePageClick={handlePageClick}
                    pageCount={totalPages}
                />
            </div>}
        </Fragment>
    )
}

export {NewsPagination}