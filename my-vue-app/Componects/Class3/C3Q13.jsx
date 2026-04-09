import React, { useState } from 'react'

function C3Q13() {

 const [count,setCount] = useState(0)

 function Restart(){
   setCount(0)
 }

 function Increase(){
   setCount(prev => {

     if(prev >= 9){
       alert("Congratulations! Limit reached")
       return prev
     }

     return prev + 1
   })
 }

 function Decrease(){
   setCount(prev => {

     if(prev <= 0){
       return 0
     }

     return prev - 1
   })
 }

 return (
 <>
 <h1>Counter App</h1>

 <h2>{count}</h2>

 <button onClick={Restart}>Restart</button>
 <button onClick={Increase}>+ Increase</button>
 <button onClick={Decrease}>- Decrease</button>

 </>
 )
}

export default C3Q13