import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchuser=createAsyncThunk("fetching/fetch",async()=>{
    const response=await fetch("https://jsonplaceholder.typicode.com/todos")
    const data=await response.json()
    return data
})