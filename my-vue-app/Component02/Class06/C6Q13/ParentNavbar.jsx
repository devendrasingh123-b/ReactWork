import React, { createContext, useState } from 'react'
import NavBarC6Q13 from './NavBarC6Q13'

export const AuthContexct=createContext()
export const ThemContext=createContext()

function ParentNavbar() {

    const [logIn,setLogin]=useState(false)
    const [them,setThem]=useState("light")

 function toggleBTN(){
  setLogin(prev => !prev)
}
// ye bhi sahi hai par upar wala sort form hai iska
    // function toggleBTN(){
    // if(logIn){
    //     setLogin(false)
    // }else{
    //     setLogin(true)
    // }

    // }


function toggleThem(){
    (them=="light")?setThem("dark"):setThem("light")
}

  return (
<>
    <div>ParentNavbar</div>
{/* <AuthContext.Provider value={{logIn}}></AuthContext.Provider>     hame jo hai wo context ki value ko samhesh object ke rup me dena chahiye */}

{/* or jab hamne context bana rakha hai to prop pass nahi karna chiaye hame uska use karna chaiye */}

<ThemContext.Provider value={{Them:them,setThems:toggleThem}}>
<AuthContexct.Provider value={{logIn,toggleBTN:toggleBTN}}>
<NavBarC6Q13 />
</AuthContexct.Provider>
</ThemContext.Provider>
</>

  )
}

export default ParentNavbar