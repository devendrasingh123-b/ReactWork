import React from 'react'

function ChildTask({data,toggle}) {
  return (
   <>
   {data.map((ele,index)=>{
    return (
        <>
        <h1>{ele.name}</h1>
        {(ele.present)?<h1>Precent</h1>:<h1>Apsent</h1>}
        <button onClick={()=>toggle(index)} >Toggle</button>
        
        </>
    )
   })}
   
   </>
  )
}

export default ChildTask