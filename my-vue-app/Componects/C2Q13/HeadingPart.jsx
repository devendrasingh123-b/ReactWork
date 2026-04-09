import React from 'react'
import BodyPart from './BodyPart'

function HeadingPart() {
    let arr=["java","react","mongoose","css"]
  return (
<>
<h1>Problem Staments</h1>

<div className='.forFlex' >

<div>The Right Plans for your bussiness</div>
<div>Lorem ipsum dolor </div>
</div>

{/* headin,ul,h,buttonData   */}
<BodyPart headin={"Start"} ul={arr} h={"Free"} buttonData={"this is also"} />
</>
  )
}

export default HeadingPart