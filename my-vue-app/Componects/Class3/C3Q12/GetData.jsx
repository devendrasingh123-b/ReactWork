import React from 'react'

function GetData({data,deleteTask,toggleTask}) {

 return (
 <>
 <h3>Task List</h3>

 {data.map((task,index)=>{

 return (

 <div key={index}
 style={{
 border:"1px solid gray",
 margin:"10px",
 padding:"10px",
 backgroundColor: task.rank==="high" ? "#ffdddd" : "white"
 }}
 >

 <h3
 style={{
 textDecoration: task.completed ? "line-through":"none"
 }}
 >
 {task.task}
 </h3>

 <p>Priority: {task.rank}</p>

 <button onClick={()=>deleteTask(index)}>Delete</button>

 <button onClick={()=>toggleTask(index)}>Toggle</button>

 </div>

 )

 })}

 </>
 )
}

export default GetData