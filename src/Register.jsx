import React, {useState} from "react"


function Register({setPage,setUser}){


const [name,setName] = useState("")
const [phone,setPhone] = useState("")
const [location,setLocation] = useState("")
const [password,setPassword] = useState("")



function register(e){

e.preventDefault()



if(name && phone && location && password){


const userData = {

name:name,
phone:phone,
location:location

}


setUser(userData)


alert("Account created successfully 🎉")

setPage("home")



}else{


alert("Please fill all information")


}


}




return(


<div className="login-page">


<h1>
FoodExpress 🍔
</h1>


<h2>
Create Account
</h2>



<form onSubmit={register}>


<input

type="text"

placeholder="Full Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>



<input

type="tel"

placeholder="Phone Number"

value={phone}

onChange={(e)=>setPhone(e.target.value)}

/>




<input

type="text"

placeholder="Location"

value={location}

onChange={(e)=>setLocation(e.target.value)}

/>




<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>




<button>

Create Account

</button>



</form>




<button onClick={()=>setPage("login")}>

Already have account? Login

</button>




<button onClick={()=>setPage("home")}>

⬅ Back Home

</button>



</div>


)


}


export default Register