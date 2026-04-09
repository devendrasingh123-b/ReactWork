import UseFetch from "./UseFetch"

function Posts(){

const {data,loading,error} =
UseFetch("https://jsonplaceholder.typicode.com/posts")

if(loading) return <h2>Loading...</h2>

if(error) return <h2>{error}</h2>

return(

<div>

{data.map((post)=>(
<p key={post.id}>{post.title}</p>
))}

</div>

)

}


export default Posts