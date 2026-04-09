import React from 'react'
import { useState } from 'react'

function Fromvaldtion() {

const [count,setCount]=useState({name:"",class:"",subject:""})

const [countArr,setCountArr]=useState([])

function handleChange(e){

  const {name,value}=e.target
  // console.log(name,value)
  // console.log(count)


  setCount({
    ...count,
    [name]:value
  })

}



function getData(e){
  e.preventDefault()


  setCountArr([...countArr,count])
  console.log(count)

setCount({

  name:"",
  class:"",
  subject:"",
  gender:""
})

}

  return (
<>
    <div>Fromvaldtion</div>

<form action=""  onSubmit={getData}>


<input type="text"   name='name' onChange={handleChange} value={count.name} />

<br />
<label htmlFor="Gen">Male 
    <input type="radio"  id='Gen'  name='gender' value={"Male"}  checked={count.gender==="Male"} onChange={handleChange} />
</label>

<label htmlFor="Gen01">Female</label>
<input type="radio"  id='Gen01' value={"Female"}  name='gender' checked={count.gender==="Female"} onChange={handleChange}/>


<button>Click</button>


</form>


</>  )
}

export default Fromvaldtion