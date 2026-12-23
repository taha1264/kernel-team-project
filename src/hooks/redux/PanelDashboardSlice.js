import { createSlice } from "@reduxjs/toolkit"

const dashboardFilterSlice = createSlice({
    name: "dashboardFilter",

    initialState: {
        searchValue: "",
        teacherValue: "",
        minPrice: 0,
        maxPrice: 10000000,
        fromDate: null,
        toDate: null,
    },

    reducers: {
        setSearchValue: (state , action) => {
            state.searchValue = action.payload
        },

        setTeacherValue: (state , action) => {
            state.teacherValue = action.payload
        },

        setMinPrice: (state , action) => {
            state.minPrice = action.payload
        },

        setMaxPrice: (state , action) => {
            state.maxPrice = action.payload
        },

        setFromDate: (state , action) => {
            state.fromDate = action.payload
        },

        setToDate: (state , action) => {
            state.toDate = action.payload
        },
    }
})

export const {
    setSearchValue , 
    setTeacherValue , 
    setMinPrice , 
    setMaxPrice , 
    setFromDate , 
    setToDate ,
} = dashboardFilterSlice.actions;

export default dashboardFilterSlice.reducer