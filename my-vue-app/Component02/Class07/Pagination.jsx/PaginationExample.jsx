import React, { useEffect, useState } from "react";

function PaginationExample() {

  // full API data
  const [allData, setAllData] = useState([]);

  // current page
  const [page, setPage] = useState(1);

  // loading state
  const [loading, setLoading] = useState(true);

  // error state
  const [error, setError] = useState(null);

  // how many items per page
  const perPage = 10;

  // =============================
  // Fetch API Data
  // =============================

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

  // =============================
  // Pagination Logic
  // =============================

  const start = (page - 1) * perPage;

  const end = start + perPage;

  const paginatedData = allData.slice(start, end);

  // total pages
  const totalPages = Math.ceil(allData.length / perPage);

  // =============================
  // Page Handlers
  // =============================

  function nextPage() {

    if (page < totalPages) {
      setPage(page + 1);
    }

  }

  function prevPage() {

    if (page > 1) {
      setPage(page - 1);
    }

  }

  // =============================
  // Loading / Error
  // =============================

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  // =============================
  // UI
  // =============================

  return (

    <div style={{ width: "90%", margin: "auto", textAlign: "center" }}>

      <h2>Comments Pagination</h2>

      {/* Pagination Buttons */}

      <button
      id="one"
        onClick={prevPage}
        disabled={page === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 20px" }}>
        Page {page} of {totalPages}
      </span>

      <button
         
        onClick={nextPage}
        disabled={page === totalPages}
      >
        Next
      </button>

      <hr />

      {/* Data Grid */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: "20px"
        }}
      >

        {paginatedData.map((item) => (

          <div
            key={item.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              borderRadius: "10px"
            }}
          >

            <h4>{item.name}</h4>

            <p>{item.body}</p>

            <small>{item.email}</small>

          </div>

        ))}

      </div>

    </div>

  );

}

export default PaginationExample;