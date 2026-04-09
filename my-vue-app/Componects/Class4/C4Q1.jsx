import React, { useEffect, useState } from 'react'

function C4Q1() {

const [data,setData]=useState([])
const [error,setError]=useState(null)
const [loding,setLoding]=useState(true)


useEffect(()=>{

async function getData(){


    try {
        
        let res=await fetch("https://fakestoreapi.com/products")
        let dat=await res.json()
        // console.log(dat)

        setData(dat)

        // console.log(data)

    } catch (error) {
        setError(error)
        
    }finally{

        setLoding(false)
    }

}

getData()

},[])

console.log(data)

if(loding){
    return <h1>Loding .....</h1>
}


if(error){
    return <h1>Somthing went wrng</h1>
}


  return (

<>
<h1>data is here</h1>

{data.map((item)=>(
<div key={item.id}>
<h3>{item.title}</h3>
<p>{item.price}</p>
</div>
))}

</>
)
}

export default C4Q1