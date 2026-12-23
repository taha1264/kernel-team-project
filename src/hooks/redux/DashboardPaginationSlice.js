import { createSlice } from "@reduxjs/toolkit"

const dashboardPaginationSlice = createSlice({
    name: "dashboardPagination",

    initialState: {
        pageNumber: 1,
        totalPages: 1,
    },

    reducers: {
        setPageNumber: (state , action) => {
            state.pageNumber = action.payload
        },

        setTotalPages: (state , action) => {
            state.totalPages = action.payload
        }
    }
})

export const {setPageNumber , setTotalPages} = dashboardPaginationSlice.actions;

export default dashboardPaginationSlice.reducer