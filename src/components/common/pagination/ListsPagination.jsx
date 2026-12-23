import ReactPaginateModule from "react-paginate" 

const ReactPaginate = ReactPaginateModule.default ?? ReactPaginateModule
const ListsPagination=({ pageCount , handlePageClick, forcePage })=>{

    return(
        <>
            <div>
                <ReactPaginate
                    breakLabel="..."
                    nextLabel=">"
                    previousLabel="<"
                    onPageChange={handlePageClick}
                    pageRangeDisplayed={3}
                    pageCount={pageCount}
                    forcePage={forcePage}
                    renderOnZeroPageCount={null}
                    containerClassName="flex justify-center items-center my-10 mx-5 w-fit bg-(--color-background2) dark:bg-(--color-body) rounded-lg"
                    pageClassName="flex hover:text-(--color-primary) justify-center items-center w-10 h-12"
                    activeClassName="bg-(--color-primary) block text-white rounded-lg"
                    nextClassName="flex hover:text-(--color-primary) text-xl justify-center rounded-l-lg items-center w-10 h-12 cursor-pointer"
                    previousClassName="flex text-xl hover:text-(--color-primary) justify-center rounded-r-lg items-center w-10 h-12 cursor-pointer"
                />
            </div>
        </>
    )
}

export {ListsPagination}