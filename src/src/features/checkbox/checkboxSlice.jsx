// slice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    checked: '',
    checkedRows: [],
};

const checkBoxSlice = createSlice({
    name: 'check',
    initialState,
    reducers: {
        isCheckedBox: (state, action) => {
            state.checked = action.payload;
        },
        toggleRowChecked: (state, action) => {
            const { index } = action.payload;
            state.checkedRows[index] = !state.checkedRows[index];
        },
    },
});

export const { isCheckedBox, toggleRowChecked } = checkBoxSlice.actions;
export default checkBoxSlice.reducer;