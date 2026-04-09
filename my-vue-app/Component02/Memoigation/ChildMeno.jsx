// import React from "react";

// const Child = React.memo(function Child({name}) {

//   console.log("Child Rendered")

//   return <h2>{name}</h2>

// })

// export default Child


import React from 'react'

let ChildMeno=React.memo(function ChildMeno() {

    console.log("hello")

  return (
    <div>ChildMeno</div>
  )
})

export default ChildMeno