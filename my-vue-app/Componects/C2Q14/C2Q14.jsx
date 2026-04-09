import React, { useState } from 'react'

function C2Q14() {

    const [countent,setCountent]=useState("")
const blogs = [
  { title: "Mastering JavaScript", content: "JavaScript is a powerful language for web development." },
  { title: "React in Indian Startups", content: "React is widely used in many Indian tech companies." },
  { title: "Career in Web Development", content: "Explore job roles and growth in web development." },
];

function countentUpdateButton(e){
    console.log(e)
    console.log(e.target.attributes)

    setCountent(blogs[e.target.getAttribute("id")].content)

    
//     console.log(e.target.innerText)
// let val=e.target.innerText
//     blogs.map((ele)=>{
//         if(val==ele.title){
//             setCountent(ele.content)
//         }
//     })
    


}

  return (
<>
<ul onClick={countentUpdateButton}>
    
    {blogs.map((ele,index)=>{
        return <li key={index}  id={index} >{ele.title}</li>
    })}
    
    </ul> 

 <div>{(countent)?countent:"nothing is here"}</div>

</> 
)



}

export default C2Q14


