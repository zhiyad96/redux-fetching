import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchuser } from './thunk';

function Counter() {
    const dispatch=useDispatch();
    const data=useSelector((state)=>state.fetchi.data)
    console.log(data);
    
  return (
    <div>
        <button onClick={()=>dispatch(fetchuser())}>fetching</button>
        <ul>
            {data.map((d)=>(<li key={d.id}>{d.title}</li>))}
        </ul>
    </div>
  )
}

export default Counter