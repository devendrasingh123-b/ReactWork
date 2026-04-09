import React, { useEffect, useState } from 'react'

function UseFetch(url) {

    const [data,setData]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState(null)


    useEffect(()=>{

               async function getData(){
               try {
                
                let res=await fetch(url)
                let data=await res.json()
                 
                setData(data)

               } catch (error) {
                
                setError("something went wrong")

               }finally{

                setLoading(false)
               }
               }

               getData()
    },[url])


return{data,loading,error}

}

export default UseFetch