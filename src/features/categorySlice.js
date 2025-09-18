import { createSlice } from "@reduxjs/toolkit";

const initValue = {
    category: ''
}


const categorySlice = createSlice({
    name: 'category' , 
    initialState :  initValue,
    reducers: {
         setCategory:(state , actions ) =>{
          state.category = actions.payload;
         }
    }
})

export const {setCategory} = categorySlice.actions

export default  categorySlice.reducer


