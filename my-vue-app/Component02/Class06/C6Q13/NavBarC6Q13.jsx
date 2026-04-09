import React, { useContext } from 'react'
import { AuthContexct, ThemContext } from './ParentNavbar'
import BodyPart from './BodyPart'

function NavBarC6Q13() {
    const auth=useContext(AuthContexct)
    const Them=useContext(ThemContext)
    console.log(Them)
    // console.log(toggleBTN)
    console.log(auth)

//  if(Them.Them=="light"){

//          return {"color":"red"}

//     }else{

//         return {"color":"blue"}
//     }

  return (
<>
    <div>NavBarC6Q13</div>
    <button onClick={auth.toggleBTN}>{(auth)?"LogOUt":"LogIn"}</button>

    <button  onClick={Them.setThems}>{Them.Them}</button>



<h1  style={{color:(Them.Them=="light")?"yellow":"blue  "}} >Body part is coming ...</h1>

<BodyPart/>
</>  )
}

export default NavBarC6Q13