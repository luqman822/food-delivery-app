import React from "react"


function Profile({user,setPage}){


function logout(){

setPage("home")

}




return(


<div className="profile-page">


<h1>
My Profile 👤
</h1>



<div className="profile-card">


<h2>
{user ? user.name : "User"}
</h2>



<p>
📱 {user ? user.phone : ""}
</p>



<p>
📍 {user ? user.location : ""}
</p>




<button onClick={logout}>

Logout

</button>



</div>



</div>


)


}


export default Profile