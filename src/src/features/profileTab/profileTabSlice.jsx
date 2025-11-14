import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    currentProfileTab: 1,
};


const profileTabSlice = createSlice({
    name: 'profileTab',
    initialState,
    reducers: {
        toggleProfileTab: (state, { payload }) => {
            state.currentProfileTab = payload;
        },
    }
});


export const { toggleProfileTab } = profileTabSlice.actions;
export default profileTabSlice.reducer;