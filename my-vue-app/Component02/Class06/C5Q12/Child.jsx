import React from 'react'
import { useContext } from 'react'
import { themContext } from './PatentContext'

function child() {
let them=useContext(themContext)
console.log(them)

  return (
    <div style={{"color":(them=="dark")?"red":"green"}}>child</div>

  )
}

export default child