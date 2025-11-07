import { configureStore } from "@reduxjs/toolkit";
import fetchreducer from "./todoslice";

export const store =configureStore({
    reducer:{
        fetchi:fetchreducer
    }
})