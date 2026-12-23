import { createSlice } from "@reduxjs/toolkit"

const courseSlice = createSlice({
    name: "courses",

    initialState: {
        courseData: []
    },

    reducers: {
        setCoursesData: (state , action) => {
            state.courseData = action.payload
        },
    }
})

export const {setCoursesData} = courseSlice.actions;

export default courseSlice.reducer