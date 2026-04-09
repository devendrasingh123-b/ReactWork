import React, { useState } from 'react'

function C5Q3() {
const [profile,setProfile]=useState([
    {
        name:"devendra",
        age:12,
        bio: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eos voluptatibus est, esse corrupti impedit quia inventore cupiditate? Eligendi ipsum obcaecati rerum iure aspernatur fuga quo blanditiis alias quas possimus? Atque!"

    },{
        name:"rajat",
        age:14,
        bio: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eos voluptatibus est"
    }
])

  return (
<>
    <div>C5Q3</div>

<ProfileCard  profile={profile} />

</>
)
}



function ProfileCard({profile}){
    console.log(profile)
    return (
        <>
        <h1>this is Profile care</h1>

        {profile.map((ele)=>{
let val
if(ele.bio.length>=100){
     val=ele.bio.slice(0,100)+"Read More"
}else{
    val=ele.bio
}

return (
<>

<h1>{ele.name}</h1>
<h4>{ele.age}</h4>
<p>{val}</p>




</>
)


        })}
        
        </>
    )

}

export default C5Q3