import { createSlice } from "@reduxjs/toolkit"

const profileIInfoSlice = createSlice({
    name: "profileInfo",

    initialState: {
        userInfo: [],
    },

    reducers: {
        setUserInfo: (state , action) => {
            state.userInfo = action.payload
        },
    }
})

export const {setUserInfo} = profileIInfoSlice.actions;

export default profileIInfoSlice.reducer