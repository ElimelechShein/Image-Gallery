import { createSlice } from "@reduxjs/toolkit";

const initValue = {
    sortBy: ''
}


const sortBySlice = createSlice({
    name: 'sortBy' , 
    initialState :  initValue,
    reducers: {
         setSortBy:(state , actions ) =>{
          state.sortBy = actions.payload;
         }
    }
})

export const {setSortBy} = sortBySlice.actions

export default  sortBySlice.reducer
