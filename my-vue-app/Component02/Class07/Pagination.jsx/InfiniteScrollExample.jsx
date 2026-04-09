import React, { useEffect, useState } from "react";

function InfiniteScrollExample() {

  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  async function fetchData() {

    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`
    );

    const data = await res.json();

    // old data + new data
    setPosts((prev) => [...prev, ...data]);

  }

  useEffect(() => {
    fetchData();
  }, [page]);

  useEffect(() => {

    function handleScroll() {

      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 10
      ) {
        setPage((prev) => prev + 1);
      }

    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <div>

      <h1>Infinite Scroll Demo</h1>

      {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}

    </div>

  );

}

export default InfiniteScrollExample;