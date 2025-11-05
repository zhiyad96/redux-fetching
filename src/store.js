import { configureStore } from "@reduxjs/toolkit";
import  dataReducer from "./todoslice"
export const store= configureStore({
  reducer:{
    fetchi:dataReducer
  }
})