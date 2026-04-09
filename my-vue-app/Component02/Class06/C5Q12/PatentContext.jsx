import React, { createContext,useState } from 'react'
import Child from "./Child"

export const  themContext=createContext()

function PatentContext() {
  
   const [them, setThem]=useState("dark")

    function handlesub(){
        if(them=="dark"){
            setThem("light")
        }else{
            setThem("dark")
        }
    }

  return (

<>
    <div>parentContext</div>

    <button onClick={handlesub}>{them}</button>


<themContext.Provider  value={them}>
    <Child/>
</themContext.Provider>

</>

)

}

export default PatentContext