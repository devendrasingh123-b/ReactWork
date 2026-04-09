import React from 'react'

function BodyPart({headin,ul,h,buttonData}) {
  return (
<>

<div className='forFlex'>

<div><h1>{headin}</h1></div>
<div>
    <ul>
    {ul.map((ele)=>{

return <li>{ele}</li>

})}
</ul>
</div>
<div>
<h1>{h}</h1>

</div>
<div>
{buttonData}

</div>

</div>


</>)
}

export default BodyPart