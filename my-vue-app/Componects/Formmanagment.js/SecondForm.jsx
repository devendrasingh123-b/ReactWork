import React, { useState } from 'react'

function FormSecond() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: ""
  })

  function handleChange(e) {
    console.log(e.target)   
    const { name, value } = e.target
console.log(name,value)

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function getData(e) {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <>
      <form onSubmit={getData}>

        <input 
          type="text" 
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input 
          type="text" 
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input 
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />

        <button>Click</button>
      </form>
    </>
  )
}

export default FormSecond