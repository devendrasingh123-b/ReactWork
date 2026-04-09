import React, { useEffect, useRef, useState } from "react";

function FetchData01() {

  // API ka pura data
  const [allData, setAllData] = useState([]);

  // screen par jo data dikhega
  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // current page store karne ke liye useRef
  const pageRef = useRef(1);

  // har page par kitne items
  const perPage = 10;

  // =========================
  // API Fetch
  // =========================

  useEffect(() => {

    async function getData() {

      try {

        let res = await fetch(
          "https://rickandmortyapi.com/api/character"
        );

        let result = await res.json();

        let characters = result.results;

        // pura data store
        setAllData(characters);

        // first page data show
        setData(characters.slice(0, perPage));

      } catch (err) {

        setError(err);

      } finally {

        setLoading(false);

      }

    }

    getData();

  }, []);

  // =========================
  // Pagination Function
  // =========================

  function updatePageData() {

    // current page
    let page = pageRef.current;

    // start index
    let start = (page - 1) * perPage;

    // end index
    let end = start + perPage;

    // slice karke 10 items
    let paginatedData = allData.slice(start, end);

    setData(paginatedData);

  }

  // =========================
  // Next Page
  // =========================

  function Next() {

    pageRef.current = pageRef.current + 1;

    updatePageData();

  }

  // =========================
  // Previous Page
  // =========================

  function Pre() {

    if (pageRef.current > 1) {

      pageRef.current = pageRef.current - 1;

      updatePageData();

    }

  }

  // =========================
  // Loading
  // =========================

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Something went wrong</h2>;
  }

  // =========================
  // UI
  // =========================

  return (

    <>
      <h2>Rick and Morty Characters</h2>

      {/* pagination buttons */}

      <button onClick={Pre}>Previous</button>

      <span> Page {pageRef.current} </span>

      <button onClick={Next}>Next</button>

      <hr />

      {/* character list */}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "20px" }}>

        {data.map((char) => (

          <div key={char.id}>

            <h4>{char.name}</h4>

            <img src={char.image} width="120" />

          </div>

        ))}

      </div>

    </>

  );

}

export default FetchData01;