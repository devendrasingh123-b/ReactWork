// import React, { useState } from 'react'

// function FetchData() {

//   const [data,setData]=useState([]);
//   const [loding,setLoding]=useState(false);
//   const [error,setError]=useState(null);

//   const [name,setName]=useState("")

//   const [sort,setSort]=useState("")

//   const [memeFilterval,setMema]=useState("")


//   //  for Get data 
// async function getData(){

//    try {
        
//         setLoding(true)
//         let res=await fetch("https://api.imgflip.com/get_memes")
//         let data01=await res.json()

        
//         // console.log(data01.data.memes[0])
//         setData(data01.data.memes)

//     } catch (error) {
//       console.log(error.message)
//        setError(error.message)
//     }finally{
//       setLoding(false)
//     }

// }



// if(loding){
//   return <h1>Loding ...</h1>
// }


// if(error){
//   return <h1>Something went</h1>
// }

// console.log(data)




// // meme Search By name


// function SearchByName(){
//   console.log(name)


//   let val=data.filter((ele)=>{
    
//     return ele.name.toLowerCase().includes(name.toLowerCase())

//   })


//   if(val.length==0){
//     setData("Nothing will be Find")
//   }else{
//     setData(val)
//   }

//   setName("")

// }



// // sort by width

// function handleChange(e){

//   console.log(e.target)
//   console.log(e.target.value)
 
//   setSort(e.target.value)


//   let val=data.sort((a,b)=>{

// if(sort=="Asending"){
//   return a.width-b.width
// }else{
//   return b.width-a.width
// }


//   })


//   setData(val)

// }


// // filter by mame

// function memeFilter(e){
//   console.log(e.target.value)

//   let val=e.target.value

// let newval=data.filter((ele,index)=>{

// if(val=="up500"){
//       return ele.width>500
// }else{
//   return ele.height>500
// }


// })

// setData(newval) 

// }




//   return (
//   <>
//     <button onClick={getData}>Load meme</button>


// {/* Search by name */}

// <h5>Search by Name</h5><input type="text" value={name}  onChange={(e)=>{setName(e.target.value)}}/>
// <button onClick={SearchByName}>Click</button>


// {/* Sort by width */}

// <label htmlFor="one">Asending 
//   <input type="radio"  id='one' onChange={handleChange}  value={"Asending"} checked={sort=="Asending"} name="asen" />
// </label>


// <label htmlFor="two">Desending 
//   <input type="radio"  id='two' onChange={handleChange} value={"Desending"}  checked={sort=="Desending"} name="asen" />
// </label>



// {/* filter by mema width */}

// <select name="" id="" onChange={memeFilter}>

// <option value="up500"> up500 </option>
// <option value="upheight500">upheight500</option>
// </select>

//    <div className='parentDiv'>

// {  

// (Array.isArray(data))? data.map((ele,index)=>{
//       return (
// <div key={index}>
// <h3>{ele.name}</h3>
// <img src={ele.url} alt={ele.name}/>

// </div>

//       )
//     }) : <h1>{data}</h1>

// }

// </div>
        
    
//   </>
//   )
// }

// export default FetchData



import React, { useRef, useState } from "react";
import axios from "axios";
import "./meme.css"; // external css file for grid

function FetchData() {

  // original API data (never change this)
  const [allMemes, setAllMemes] = useState([]);

  // display data after search/sort/filter
  const [memes, setMemes] = useState([]);

  // loading state
  const [loading, setLoading] = useState(false);

  // error state
  const [error, setError] = useState(null);

  // search input value
  const [search, setSearch] = useState("");

  // sort state
  const [sortOrder, setSortOrder] = useState("");

  // ==============================
  // Fetch Data from API
  // ==============================

   

  async function getData() {

    try {

      // loading start
      setLoading(true);

      // axios se API call
      const res = await axios.get("https://api.imgflip.com/get_memes");

      // memes array nikala
      const memesData = res.data.data.memes;

      // original data store
      setAllMemes(memesData);

      // display data store
      setMemes(memesData);

    } catch (err) {

      // error handle
      setError("API Failed");

    } finally {

      // loading stop
      setLoading(false);
    }
  }

  // ==============================
  // Search Meme By Name
  // ==============================

  function searchMemes() {

    // name ko lowercase me convert kiya
    const filtered = allMemes.filter((meme) =>

      meme.name.toLowerCase().includes(search.toLowerCase())

    );

    // filtered memes set
    setMemes(filtered);
  }



  
  // ==============================
  // Sort by Width
  // ==============================

  function handleSort(e) {

    const order = e.target.value;

    // sort state set
    setSortOrder(order);

    // spread operator se copy banai
    const sorted = [...memes].sort((a, b) => {

      if (order === "asc") {
        return a.width - b.width;
      } else {
        return b.width - a.width;
      }

    });

    setMemes(sorted);
  }

  // ==============================
  // Filter Memes
  // ==============================

  function filterMemes(e) {

    const val = e.target.value;

    let filtered;

    if (val === "width") {

      // width > 500
      filtered = allMemes.filter((meme) => meme.width > 500);

    } else {

      // height > 500
      filtered = allMemes.filter((meme) => meme.height > 500);

    }

    setMemes(filtered);
  }

  // ==============================
  // Reset All Filters
  // ==============================

  function resetAll() {

    // original data wapas
    setMemes(allMemes);

    setSearch("");

    setSortOrder("");
  }

  // ==============================
  // Conditional Rendering
  // ==============================

  if (loading) {
    return <h2>Loading memes...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  // ==============================
  // UI
  // ==============================

  return (

    <div className="container">

      <h1>Meme Explorer</h1>

      {/* Load Meme Button */}
      <button onClick={getData}>Load Memes</button>

      <hr />

      {/* Search Section */}
      <h3>Search Meme By Name</h3>

      <input
        type="text"
        placeholder="Search meme..."
        value={search}
        onChange={(e) =>{ setSearch(e.target.value)
         
        }}
      />

      <button onClick={searchMemes}>Search</button>

      <hr />

      {/* Sort Section */}
      <h3>Sort by Width</h3>

      <label>
        Ascending
        <input
          type="radio"
          value="asc"
          checked={sortOrder === "asc"}
          onChange={handleSort}
        />
      </label>

      <label>
        Descending
        <input
          type="radio"
          value="desc"
          checked={sortOrder === "desc"}
          onChange={handleSort}
        />
      </label>

      <hr />

      {/* Filter Section */}
      <h3>Filter Memes</h3>

      <select onChange={filterMemes}>
        <option value="">Select Filter</option>
        <option value="width">Width greater than 500</option>
        <option value="height">Height greater than 500</option>
      </select>

      <hr />

      {/* Reset Button */}
      <button onClick={resetAll}>Reset</button>

      <hr />

      {/* Meme Grid */}

      {memes.length === 0 ? (

        <h2>No memes found</h2>

      ) : (

        <div className="memeGrid">

          {memes.map((meme) => (

            <div key={meme.id} className="card">

              <h4>{meme.name}</h4>

              <img src={meme.url} alt={meme.name} />

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default FetchData;




// import React, { useRef, useState } from "react";

// function FetchData() {

//   const [search, setSearch] = useState("");
//   const [memes, setMemes] = useState([]);
//   const [allMemes, setAllMemes] = useState([]);

//   const debounceRef = useRef(null);

//   function handleSearch(value) {

//     setSearch(value);

//     // previous timeout clear
//     clearTimeout(debounceRef.current);

//     // new timeout
//     debounceRef.current = setTimeout(() => {

//       const filtered = allMemes.filter((meme) =>
//         meme.name.toLowerCase().includes(value.toLowerCase())
//       );

//       setMemes(filtered);

//     }, 500);

//   }

//   return (

//     <div>

//       <input
//         type="text"
//         placeholder="Search meme..."
//         value={search}
//         onChange={(e) => handleSearch(e.target.value)}
//       />

//     </div>

//   );

// }

// export default FetchData;