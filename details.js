document.addEventListener("DOMContentLoaded",()=>{
    let recipeDetails=document.getElementById("recipeDetails");
    let allrecipes=JSON.parse(localStorage.getItem("allrecipes"));
    let recipeId=localStorage.getItem("recipeId");
    if (allrecipes && recipeId) {
        let selectedRecipe = allrecipes.find((jk)=>{
            return jk.id==recipeId;
        });
        if (selectedRecipe) {
            recipeDetails.innerHTML=`
             <div id="qw">
                <div id="mk">
                   <div id="img">
                     <img src="${selectedRecipe.image}"/>
                   </div>
                   <div id="mk2">
                     <h1>${selectedRecipe.name}</h1>
                     <h2>Cuisine:<b>${selectedRecipe.cuisine}</b></h2>
                     <h2>Instructions:<p>${selectedRecipe.instructions}</p></h2>
                     <h3>Calories:${selectedRecipe.caloriesPerServing}</h3>
                     <div id="buttons">
                        <button id="bts">ADD to Cart</button>
                        <button id="btn">Home</button>
                     </div>
                   </div>
                </div>
                <div id="reviwe">
                  <h1>Customer Review</h1>
                  
                  <h1>Rating:${selectedRecipe.rating}</h1>
                  
                  <h4>FoodType:${selectedRecipe.mealType}</h4>
                </div>
             </div>
            `;

              document.getElementById("btn")
               .addEventListener("click",()=>{
                 window.location.href="../Home/Home.html"
               });

               document.getElementById("bts")
                .addEventListener("click",()=>{
                    cartRecipe(selectedRecipe);
                });
        } else {
            recipeDetails.innerHTML=`<p>Recipe Not Avalible</p>`
        }
    }
      else{
        recipeDetails.innerHTML=`<p>Product Not Found</p>`
      }
});

function reviews(reviews) {
    let o =""
    reviews.map((r)=>{
        o +=`<div>
          <p>${"❤️".repeat(r.rating)+"🖤".repeat(5-r.rating)}</p>
        </div>`
    })
    return o
};

function cartRecipe(recipe) {
    console.log(recipe);
    let cart=JSON.parse(localStorage.getItem("cart"))||[];
    cart.push(recipe);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Recipe added successfuly");
}