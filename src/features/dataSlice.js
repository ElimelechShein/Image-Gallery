import { createSlice } from "@reduxjs/toolkit";

const initValue = {
    data: []
}


const dataSlice = createSlice({
    name: 'data' , 
    initialState :  initValue,
    reducers: {
         setData:(state , actions ) =>{
          state.data = actions.payload;
         }
    }
})

export const {setData} = dataSlice.actions

export default  dataSlice.reducer


