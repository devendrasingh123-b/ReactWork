import React, { useContext } from 'react'
import { dataContext } from './ParentCom'

function Child01() {
    let contxt=useContext(dataContext)
  console.log(contxt)
    return (
   
    
 <>
 {contxt.map((ele)=>{
    return <h1>{ele}</h1>
 })}
 
 </>

  )
}

export default Child01