import React, { useEffect, useState } from 'react'

function PaginationTry() {


  // full API data
  const [allData, setAllData] = useState([]);

  // current page
  const [page, setPage] = useState(1);

  // loading state
  const [loading, setLoading] = useState(true);

  // error state
  const [error, setError] = useState(null);

    // updataData
//   const [updataData,setUpdataData]=useState([])  

  let pageperPage=10;


useEffect(() => {

    async function getData() {

      try {

        const res = await fetch(
          "https://jsonplaceholder.typicode.com/comments"
        );

        const data = await res.json();

        setAllData(data);

      } catch (err) {

        setError("API failed");

      } finally {

        setLoading(false);

      }

    }

    getData();

  }, []);



let start=(page-1)* pageperPage;
let end=start+pageperPage


let totalPages=Math.ceil(allData.length/pageperPage)



function Pre(){

if(page>1){
    setPage(Pre=>Pre-1)
}


}

function Next(){

    if(totalPages>page){
        setPage(pre=>pre+1)
    }
}


let val=allData.slice(start,end)



  return (
    <>
    
    <button onClick={Pre}  disabled={page==1}>Pre</button>
    <button onClick={Next} disabled={page==totalPages}>Next</button>

    {val.map((ele,index)=>{


return(
    <div key={index}>
        <h1>{ele.name}</h1>
        <p>{ele.body}</p>
    </div>
)


    })}
    
    </>
  )
}

export default PaginationTry