import { createSlice } from "@reduxjs/toolkit"

const courseSortSlice = createSlice({
    name: "courseSort",

    initialState: {
        sortType: "",
    },

    reducers: {
        setSortType: (state , action) => {
            state.sortType = action.payload
        },
    }
})

export const { setSortType } = courseSortSlice.actions;

export default courseSortSlice.reducer