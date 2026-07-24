import './App.css'
import {useState} from 'react'

import Login from './Login'
import Register from './Register'
import Checkout from './Checkout'
import Profile from './Profile'


function App(){

const [page,setPage] = useState("home")

const [user,setUser] = useState(null)

const [cart,setCart] = useState([])

const [category,setCategory] = useState("All")

const [search,setSearch] = useState("")



const foods=[

{
name:"Burger 🍔",
price:5000,
category:"Fast Food",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
},

{
name:"Pizza 🍕",
price:8000,
category:"Pizza",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591"
},

{
name:"Chicken 🍗",
price:6000,
category:"Chicken",
image:"https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec"
},

{
name:"Juice 🥤",
price:3000,
category:"Drinks",
image:"https://images.unsplash.com/photo-1622597467836-f3285f2131b8"
}

]



function addToCart(food){

const item = cart.find(
(x)=>x.name===food.name
)


if(item){

setCart(

cart.map(x=>

x.name===food.name

?

{
...x,
quantity:x.quantity+1
}

:

x

)

)

}else{

setCart([
...cart,
{
...food,
quantity:1
}
])

}

}




function increase(index){

setCart(

cart.map((item,i)=>

i===index

?

{
...item,
quantity:item.quantity+1
}

:

item

)

)

}




function decrease(index){

setCart(

cart.map((item,i)=>

i===index && item.quantity>1

?

{
...item,
quantity:item.quantity-1
}

:

item

)

)

}




function remove(index){

setCart(
cart.filter((_,i)=>i!==index)
)

}





const filteredFoods = foods.filter(food=>

(category==="All" || food.category===category)

&&

food.name.toLowerCase()
.includes(search.toLowerCase())

)





if(page==="login"){

return <Login setPage={setPage} setUser={setUser}/>

}



if(page==="register"){

return <Register setPage={setPage} setUser={setUser}/>

}



if(page==="checkout"){

return <Checkout cart={cart}/>

}



if(page==="profile"){

return <Profile user={user} setPage={setPage}/>

}





return(

<div>


<nav>

<h1>
FoodExpress 🍔
</h1>


<div>

<a onClick={()=>setPage("home")}>
Home
</a>


<a onClick={()=>setPage("checkout")}>
Cart ({cart.length})
</a>



{

user ?

<a onClick={()=>setPage("profile")}>
Profile 👤
</a>

:

<a onClick={()=>setPage("login")}>
Login
</a>

}


</div>

</nav>





<section className="hero">


<h2>
Delicious Food Delivered Fast 🚀
</h2>


<p>
Your favourite meals at your doorstep
</p>



<input

placeholder="Search food..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</section>





<div className="categories">


<button onClick={()=>setCategory("All")}>
All
</button>


<button onClick={()=>setCategory("Fast Food")}>
🍔 Fast Food
</button>


<button onClick={()=>setCategory("Pizza")}>
🍕 Pizza
</button>


<button onClick={()=>setCategory("Chicken")}>
🍗 Chicken
</button>


<button onClick={()=>setCategory("Drinks")}>
🥤 Drinks
</button>


</div>





<h2>
Popular Foods 🔥
</h2>




<div className="foods">


{

filteredFoods.map((food,index)=>(


<div className="card" key={index}>


<img src={food.image}/>


<h3>
{food.name}
</h3>


<p>
⭐ 4.8
</p>


<h3>
Tsh {food.price}
</h3>


<button onClick={()=>addToCart(food)}>

Add To Cart 🛒

</button>


</div>


))


}


</div>





</div>

)


}


export default App