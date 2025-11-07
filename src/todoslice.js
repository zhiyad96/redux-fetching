import { createSlice } from "@reduxjs/toolkit";
import { fetchuser } from "./thunk";

export const fetchslice=createSlice({
    name:"fetch",
    initialState:{
        data:[],
        loading:false,
        error:""
    },
    reducers:{} ,
    extraReducers:(builder)=>{
        builder
        .addCase(fetchuser.pending,(state)=>{
            state.loading=true
        })
        .addCase(fetchuser.fulfilled,(state,action)=>{
            state.data=action.payload
        })
        .addCase(fetchuser.rejected,(state,action)=>{
            state.error=action.error.message
        })
    }

})
export default fetchslice.reducer