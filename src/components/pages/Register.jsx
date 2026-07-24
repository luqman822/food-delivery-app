import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"

import { auth, db } from "./firebase"



function Register({setPage}){


const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [phone,setPhone] = useState("")
const [location,setLocation] = useState("")
const [password,setPassword] = useState("")



async function register(e){

e.preventDefault()


try{


const userCredential = await createUserWithEmailAndPassword(

auth,

email,

password

)



const user = userCredential.user



await setDoc(doc(db,"users",user.uid),{


name:name,

email:email,

phone:phone,

location:location,

createdAt:new Date()


})



alert("Account created successfully 🎉")


setPage("login")



}

catch(error){


alert(error.message)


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

placeholder="Full Name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>



<input

type="email"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>




<input

placeholder="Phone Number"

value={phone}

onChange={(e)=>setPhone(e.target.value)}

/>




<input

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



</div>


)


}


export default Register      