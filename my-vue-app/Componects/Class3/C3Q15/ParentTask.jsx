import React from 'react'
import ChildTask from './ChildTask'
import { useState } from 'react'

function ParentTask() {

const [students,setStudents] = useState([
 {id:1,name:"Rahul",present:true},
 {id:2,name:"Aman",present:false},
 {id:3,name:"Riya",present:true},
 {id:4,name:"Neha",present:false},
 {id:5,name:"Arjun",present:true}
])


function toggleTask(i){

    let filterData=students.map((ele,index)=>{
        if(index==i){
            return  {...ele, present : !ele.present}
        }else{
            return ele
        }
    })


    setStudents(filterData)

}

  return (
<>
  <div>ParentTask</div>
  <ChildTask data={students} toggle={toggleTask} />

</>
  )
}

export default ParentTask