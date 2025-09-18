import { createSlice } from "@reduxjs/toolkit";

const initValue = {
    numPage: 1 
}


const pageSlice = createSlice({
    name: 'numPage' , 
    initialState :  initValue,
    reducers: {
         next:(state , actions ) =>{
          state.numPage ++ ;
         },
         baeck:(state , actions ) =>{
          state.numPage -- ;
         }
    }
})

export const {baeck , next } = pageSlice.actions

export default  pageSlice.reducer