import React, {useState} from "react"


function Checkout({cart}){


const [address,setAddress] = useState("")
const [phone,setPhone] = useState("")
const [payment,setPayment] = useState("")



const total = cart.reduce(

(sum,item)=>sum + (item.price * item.quantity),

0

)




function placeOrder(){


if(address && phone && payment){


alert("Order placed successfully 🎉🍔")


}else{


alert("Please complete delivery information")


}


}





return(


<div className="checkout-page">


<h1>
Checkout 🛒
</h1>



<h2>
Your Order
</h2>




{

cart.length === 0 ?


<p>
Your cart is empty
</p>


:


cart.map((item,index)=>(


<div key={index} className="order-item">


<img

src={item.image}

width="100"

/>



<h3>

{item.name}

</h3>



<p>

Quantity: {item.quantity}

</p>



<p>

Tsh {item.price * item.quantity}

</p>



</div>



))


}





<h2>

Total: Tsh {total}

</h2>




<input

type="text"

placeholder="Delivery Address 📍"

value={address}

onChange={(e)=>setAddress(e.target.value)}

/>





<input

type="tel"

placeholder="Phone Number 📱"

value={phone}

onChange={(e)=>setPhone(e.target.value)}

/>






<select

value={payment}

onChange={(e)=>setPayment(e.target.value)}

>


<option value="">

Choose Payment Method

</option>



<option>
Cash on Delivery
</option>



<option>
M-Pesa
</option>



<option>
Tigo Pesa
</option>



<option>
Airtel Money
</option>



</select>





<button onClick={placeOrder}>

Confirm Order 🚀

</button>



</div>


)


}


export default Checkout