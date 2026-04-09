import React, { useState } from 'react'

function Buttontoggle() {

    const [Color,setColor]=useState("green")

    function add(){
     
if(Color=="green"){
    setColor("red")
}else{
    setColor("green")
}

    }

  return (
<>

    <div>Buttontoggle</div>
    <div>This time Colore will be {Color}</div>
    <button  onClick={add}  style={{"backgroundColor":Color}} >Click</button>


</>  )
}

export default Buttontoggle