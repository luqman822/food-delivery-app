import React, {useState} from "react"


function Login({setPage,setUser}){


const [phone,setPhone] = useState("")
const [password,setPassword] = useState("")



function login(e){

e.preventDefault()


if(phone && password){


const userData = {

name:"FoodExpress User",
phone:phone,
location:"Tanzania"

}


setUser(userData)


alert("Login successful 🎉")


setPage("home")



}else{


alert("Please fill all fields")


}


}





return(


<div className="login-page">


<h1>
FoodExpress 🍔
</h1>


<h2>
Login
</h2>




<form onSubmit={login}>


<input

type="tel"

placeholder="Phone Number"

value={phone}

onChange={(e)=>setPhone(e.target.value)}

/>



<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>




<button>

Login

</button>



</form>





<p>
Don't have an account?
</p>



<button onClick={()=>setPage("register")}>

Create Account

</button>




<button onClick={()=>setPage("home")}>

⬅ Back Home

</button>




</div>


)


}


export default Login