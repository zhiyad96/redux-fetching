import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetching } from './thunk';




function counter() {
  const dispatch=useDispatch();
  const {data}=useSelector((state)=>state.fetchi)
  return (
    <div>
      <button onClick={()=>dispatch(fetching())}>fetching</button>
        <ul>{
          data.map((d)=><li key={d.id}>{d.title}</li>)
          }</ul>
    </div>
  )
}

export default counter