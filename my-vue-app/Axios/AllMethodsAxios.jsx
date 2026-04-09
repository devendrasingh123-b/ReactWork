axios.post("https://jsonplaceholder.typicode.com/posts",{

title:"Devendra",
body:"Learning Axios",
userId:1

})
.then((res)=>{
console.log(res.data)
})


axios.put("https://jsonplaceholder.typicode.com/posts/1",{

title:"Updated Title",
body:"Updated Body",
userId:1

})
.then((res)=>{
console.log(res.data)
})

axios.patch("https://jsonplaceholder.typicode.com/posts/1",{

title:"Only Title Updated"

})
.then((res)=>{
console.log(res.data)
})


axios.delete("https://jsonplaceholder.typicode.com/posts/1")
.then((res)=>{
console.log("Deleted")
})