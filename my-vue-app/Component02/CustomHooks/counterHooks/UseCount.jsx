import React from 'react'
import count from './count'

function UseCout() {

    let {countes,Inc,Dec}=count()


  return (
   <>
    <div>useCount</div>
    <h1>{countes}</h1>
   
   <button onClick={Inc}>INC</button>
   <button onClick={Dec}>DCR</button>
   </>
  )
}

export default UseCout