import React from 'react'

function Decleard({obj}) {

console.log(obj)

  return (
    <>
    <div>Decleard</div>
    

{
    (obj.length>0)?
    obj.map((ele)=>{
        return (
<div>
<h1>{ele.name}</h1>
<p>{ele.email}</p>
<h5>{ele.number}</h5>

</div>
)
    }):"Empty value"

}
    
    </>
  )
}

export default Decleard