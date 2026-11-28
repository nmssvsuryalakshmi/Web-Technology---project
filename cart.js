document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
});
function displayCart() {
    let cartContent=document.getElementById("cartContent");

    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    console.log(cartContent);
    console.log(cart);
    
    cartContent.innerHTML="";

    if (cart.length==0) {
        cartContent.innerHTML=`<p>Your Cart Is Empty Please Start Shopping!!</p>`
    } else {
        cart.map((jk,i)=>{
            let newElement=document.createElement("div");
            newElement.setAttribute("class","reci-info");
            newElement.innerHTML=`
              <div id="jk">
                <div id="suga">
                  <img src="${jk.image}"/>
                </div>
                <div id="jm">
                   <h2>${jk.name}</h2>
                   <h2>Cuisine:${jk.cuisine}</h2>
                   <h3>Ingredients:${jk.ingredients}</h3>
                   <br>
                   <br>
                   <button id="btn" onclick="removeFromCart(${i})">Remove</button>
                </div>
              </div>
              <br>
              <br>
            `;
            cartContent.append(newElement);
        })
    }
}

function removeFromCart(index) {
    let cart=JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    window.location.reload();
}