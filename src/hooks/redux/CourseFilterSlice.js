import { createSlice } from "@reduxjs/toolkit"

const courseFilterSlice = createSlice({
    name: "courseFilter",

    initialState: {
        searchValue: "",
        categoryValue: "",
        levelValue: "",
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

        setCategoryValue: (state , action) => {
            state.categoryValue = action.payload
        },

        setLevelValue: (state , action) => {
            state.levelValue = action.payload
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
        }
    }
})

export const {
    setSearchValue , 
    setCategoryValue ,
    setLevelValue , 
    setTeacherValue , 
    setMinPrice , 
    setMaxPrice , 
    setFromDate , 
    setToDate
} = courseFilterSlice.actions;

export default courseFilterSlice.reducer