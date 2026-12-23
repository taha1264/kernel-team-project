import { createSlice } from "@reduxjs/toolkit"

const compareSlice = createSlice({
    name: "compare",

    initialState: {
        compareIds: [],
    },

    reducers: {
        toggleCompare: (state , action) => {
            const id = action.payload

            if (state.compareIds.includes(id)) {
                state.compareIds = state.compareIds.filter((item) => item !== id)
            } else {
                state.compareIds.push(id)
            }
        },

        clearCompare: (state) => {
            state.compareIds = []
        },
    }
})

export const { toggleCompare , clearCompare } = compareSlice.actions;

export default compareSlice.reducer