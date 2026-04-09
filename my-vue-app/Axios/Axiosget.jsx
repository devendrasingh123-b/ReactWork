import react, { useEffect, useRef, useState } from "react";
import axios from "axios";



function Axiosget(){

    const [data,setData]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState(null)
    const [page,setPage]=useState(1)
    const [value,setValue]=useState("")
    const timerRef = useRef(null)

    const perPage=10;
    useEffect(()=>{

    async function getData(){

        try {

            let data=await axios.get("https://jsonplaceholder.typicode.com/comments")
            console.log(data.data)
            setData(data.data)
            
        } catch (error) {
              console.log(error)  
            setError("<h1>Something went wrong</h>")
            
        }finally{
                    setLoading(false)
        }

    }

    getData()
    
    },[])


    // function getValue(e){
    //     setValue(e.target.value)
    //     clearTimeout(timerRef.current)
        
    //     timerRef.current=setTimeout(()=>{
    //         console.log(e.target.value)
            
    //     },1000)

    // }

function getValue(e){

const val = e.target.value

setValue(val)

clearTimeout(timerRef.current)

timerRef.current = setTimeout(()=>{

console.log("Debounced value:",val)

},1000)

}



function Pre(){
    if(page>1){
        setPage(pre=>pre-1)
    }
}

function Next(){
    if(page<totalPage){
        setPage(pre=>pre+1)
    }
}


let start=(page-1)*perPage
let end=start+perPage

let PaninatadValue=data.slice(start,end)

let totalPage=Math.ceil(data.length/perPage)




    return(
        <>
<input type="text"  onChange={getValue}  value={value} />



{PaninatadValue.map((ele)=>{
    return(
<div key={ele.id} className="item">

        <h1>{ele.id}</h1>
        <p>{ele.body}</p>
        <h1>{ele.email}</h1>

</div>
    )
})}

        <button onClick={Pre} disabled={page==1}>Pre</button>
        <button onClick={Next} disabled={totalPage<=page}>Next </button>
        </>
    )
}



export default Axiosget