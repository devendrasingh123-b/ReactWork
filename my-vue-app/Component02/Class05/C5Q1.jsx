import React, { useState } from 'react'

function C5Q1() {

    const [count,setCount]=useState(0)

    function inc(){

        setCount((val)=>{
            return val=val+1
        })

    }

    function dic(){
         setCount((val)=>{
            return val=val-1
        })

    }

  return (
<>
    <div>C5Q1</div>

<Child initialValue={count} inc={inc} dic={dic} />


</>  )
}




function Child({initialValue,inc,dic}){

    console.log(initialValue)
    console.log(inc,dic)
    return(
        <>
        
<h1>{initialValue}</h1>
<button onClick={inc}>Increase</button>        
<button onClick={dic} disabled={initialValue==0} >Decrise</button>
        
        </>
    )
}

export default C5Q1