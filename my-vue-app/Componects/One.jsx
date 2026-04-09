import React from "react";



function One(Props){

    console.log(Props)
    const [count,setCount]=React.useState(0)

    function add(){
        setCount((e)=>{
            return e+1

        })
    }

return(
<>


<h1>{count}</h1>
<button onClick={add} >Click</button>
</>
)}


export default One