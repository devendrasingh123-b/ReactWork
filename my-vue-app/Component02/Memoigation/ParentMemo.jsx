import React, { useState } from 'react'
import ChildMeno from './ChildMeno'
import SimpleCom from './SimpleCom'

function ParenMemo() {
const [countes,setCount]=useState(0)


function Inc(){
    setCount(e=>e+1)
}

function Dec(){
    setCount(e=>e-1)
}

function Incriment(){
    console.log("1")
}

return(<>


<h1>{countes}</h1>
<button onClick={Inc}>Click+</button>
<button onClick={Dec}>Dec-</button>
<ChildMeno Inc={Incriment}/>

{/*  */}
<SimpleCom/>

</>)
 

}

export default ParenMemo