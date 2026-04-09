import React from 'react'
import { createContext } from 'react'
import Child01 from './Child01'

export const  dataContext=createContext()

function ParentCom() {
    let arr=["devendra","Rathore","class12"]
  return (
<>

<dataContext.Provider value={arr}>
<Child01/>
</dataContext.Provider>


</>
)
}

export default ParentCom

