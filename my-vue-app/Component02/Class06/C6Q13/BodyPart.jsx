import React, { useContext } from 'react'
import { AuthContexct } from './ParentNavbar'

function BodyPart() {
    let {logIn}=useContext(AuthContexct)
    console.log(logIn)

  return (
<>
  {(logIn)?<h1> this is loin masg and you are login bro </h1>:<h1>plase loging bro</h1>}


</>  )
}

export default BodyPart