import { createSlice } from "@reduxjs/toolkit";


const appSlice = createSlice({
    name: 'appSlice',
    initialState: {
        isMenuOpen: true,
    },
    reducers:{
        toggleMenu: (state , action) =>{
            state.isMenuOpen = !state.isMenuOpen;
        },
        closemenu: (state, action) =>{
            state.isMenuOpen = false;
        },
    }
});

export default appSlice.reducer;
export const { toggleMenu , closemenu } = appSlice.actions;