import { fetchError, fetchStart, fetchSuccess } from "./todoslice"

export const fetching=()=> async (dispatch)=>{
try{
    dispatch(fetchStart())
    const response=await fetch("https://jsonplaceholder.typicode.com/todos")
    const  data= await response.json()
    dispatch(fetchSuccess(data))
}catch(err){
    dispatch(fetchError(err.message))
}
}

