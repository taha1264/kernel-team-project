import { createSlice } from "@reduxjs/toolkit"

const paginationSlice = createSlice({
    name: "pagination",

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

export const {setPageNumber , setTotalPages} = paginationSlice.actions;

export default paginationSlice.reducer