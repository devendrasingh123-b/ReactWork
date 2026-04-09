import React, { useState } from 'react'

function count() {
const [countes,setCount]=useState(0)


function Inc(){
    setCount(e=>e+1)
}

function Dec(){
    setCount(e=>e-1)
}


  return {countes,Inc,Dec}
}

export default count