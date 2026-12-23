import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  type: null,
  id: null,
  data: null,
};

const currentContentSlice = createSlice({
  name: "currentSlice",
  initialState,
  reducers: {
    setCurrentContent: (state, action) => {
      return {
        ...initialState,
        ...action.payload,
      };
    },

    clearCurrentContent: () => initialState,
  },
});

export const {setCurrentContent , clearCurrentContent} = currentContentSlice.actions

export default currentContentSlice.reducer
