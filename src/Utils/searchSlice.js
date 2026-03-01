import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
    name: 'search',
    initialState: [],

    reducers: {
        cacheSearch: (state, action) =>{
          state = state.push(action.payload);
        },
    }

})

export const { cacheSearch } = searchSlice.actions;
export default searchSlice.reducer;