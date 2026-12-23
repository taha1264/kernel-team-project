import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ListsPagination } from "../../../../common/pagination/ListsPagination";
import { setPageNumber } from "../../../../../hooks/redux/DashboardPaginationSlice";

const PanelDashboardPagination = () => {

    const dispatch = useDispatch()

    const totalPages = useSelector((state) => state.dashboardPagination.totalPages)

    const courseFilter = useSelector((state) => state.dashboardFilter)

    const handlePageClick = (event) => {
        dispatch(setPageNumber(event.selected + 1))
        console.log("totalPages" , totalPages) 

        document.getElementById("top-of-dashboard-courses-list")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    };

    useEffect(() => {
        dispatch(setPageNumber(1))
    }, [courseFilter , dispatch]) 

    return (
        <div className="mx-auto w-fit">
            {totalPages !== 0 && <div>
                <ListsPagination
                    handlePageClick={handlePageClick}
                    pageCount={totalPages}
                />
            </div>}
        </div>
    )
}

export {PanelDashboardPagination}