import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    searchValue: "",
    categoryValue: "",
    fromDate: null,
    toDate: null,
    sortType: "",
}

const eventFilterSlice = createSlice({
    name: "eventFilter",

    initialState,

    reducers: {
        setEventSearch: (state, action) => {
            state.searchValue = action.payload
        },

        setEventCategory: (state, action) => {
            state.categoryValue = action.payload
        },

        setEventFromDate: (state, action) => {
            state.fromDate = action.payload
        },

        setEventToDate: (state, action) => {
            state.toDate = action.payload
        },

        setEventSort: (state, action) => {
            state.sortType = action.payload
        },

        resetEventFilters: () => initialState,
    }
})

export const {
    setEventSearch,
    setEventCategory,
    setEventFromDate,
    setEventToDate,
    setEventSort,
    resetEventFilters,
} = eventFilterSlice.actions

export default eventFilterSlice.reducer