import React from 'react'

function FirstForm() {

function FormDat(e){
e.preventDefault()

  const data = new FormData(e.target)   


//   console.log(e.target)
  console.log(data)
  console.log(data.get("Name"))
  console.log(data.get("Email"))


}


  return (
<>
<h1>This is for from </h1>
<form action="" onSubmit={FormDat}>
<fieldset>
<legend>School Data</legend>

<label htmlFor="One">Name</label>
<input type="text"  id='One'  name='Name' placeholder='enter your Name'/>
<br />

<label htmlFor="Two">Email</label>
<input type="email"  id='Two'  name='Email' placeholder='enter your Name'/>

<br />

<label htmlFor="Three">School Name</label>
<input type="text"  id='Three'  name='School' placeholder='enter your Name'/>

<button type='submit'>Click</button>

</fieldset>
</form>
</>
)
}

export default FirstForm