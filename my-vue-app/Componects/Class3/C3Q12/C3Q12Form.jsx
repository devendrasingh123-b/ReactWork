import React, { useState } from 'react'
import GetData from './GetData'

function C3Q12Form() {

 const [formData,setFormData]=useState({
   task:"",
   rank:"",
   completed:false
 })

 const [formArr,setFormArr]=useState([])

 function handleChange(e){
   const {name,value} = e.target

   setFormData({
     ...formData,
     [name]: value
   })
 }

 function getAllData(e){
   e.preventDefault()

   setFormArr([...formArr, formData])

   setFormData({
     task:"",
     rank:"",
     completed:false
   })
 }

 function deleteTask(index){
   const updated = formArr.filter((_,i)=> i!==index)
   setFormArr(updated)
 }

 function toggleTask(index){

   const updated = formArr.map((task,i)=>{

     if(i===index){
       return {...task, completed: !task.completed}
     }

     return task
   })

   setFormArr(updated)
 }

 return (
 <>
 <h2>Task Manager</h2>

 <form onSubmit={getAllData}>

 <input
 type="text"
 placeholder="Task name"
 value={formData.task}
 name="task"
 onChange={handleChange}
 />

 <br/><br/>

 <label>High</label>
 <input
 type="radio"
 name="rank"
 value="high"
 checked={formData.rank==="high"}
 onChange={handleChange}
 />

 <label>Medium</label>
 <input
 type="radio"
 name="rank"
 value="medium"
 checked={formData.rank==="medium"}
 onChange={handleChange}
 />

 <label>Low</label>
 <input
 type="radio"
 name="rank"
 value="low"
 checked={formData.rank==="low"}
 onChange={handleChange}
 />

 <br/><br/>

 <button>Add Task</button>

 </form>

 <GetData
 data={formArr}
 deleteTask={deleteTask}
 toggleTask={toggleTask}
 />

 </>
 )
}

export default C3Q12Form