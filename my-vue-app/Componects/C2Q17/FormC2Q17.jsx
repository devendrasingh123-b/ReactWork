import React, { useState } from 'react'
import Decleard from './Decleard';

function FormC2Q17() {

    const [formData,setFormData]=useState({
        "name":"",
        "number":"",
        "email":""
    })


    const [formObj,setFormObj]=useState([])

function getData(e){
    e.preventDefault()


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(formData.email)) {
  alert("Email should be a valid email format");
  return;
}

   if(!formData.name.trim() || !formData.email.trim()){
  alert("Name and Email cannot be empty");
  return;
}


    if(Number(formData.number) <= 0){
  alert("Number should be positive");
  return;
}
    console.log(formData)
    // setFormObj(formObj.push(formData))
    setFormObj([...formObj,formData])
    // console.log(formObj)
}


function handleChage(e){
    console.log(e)

    let {name,value}=e.target
    console.log(name,value)
 
    setFormData({
        ... formData,
        [name]:value
    })


}

  return (
<>
    <div>FormC2Q17</div>
<form action=""  onSubmit={getData}>

<label htmlFor="name">name</label>
<input type="text" placeholder='Name'  value={formData.name} name='name' onChange={handleChage}/>
<br />

<label htmlFor="email">Email</label>
{/* <input type="text" placeholder='Email'  value={formData.email}  name="email" id='email' onChange={handleChage} /> */}
<input type="email" placeholder="Email" value={formData.email} name="email" onChange={handleChage} />

<br />
<input type="number"  name='number'  value={formData.number} onChange={handleChage} />


<button >Click</button>
</form>

<Decleard obj={formObj} />



</>
)
}

export default FormC2Q17