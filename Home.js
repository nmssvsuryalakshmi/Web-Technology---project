let recipe=[];
function fetchData() {
  fetch("https://dummyjson.com/recipes")
   .then((res)=>{
    return res.json();    
   })
   .then((jk)=>{
     console.log(jk.recipes);
     recipe=jk.recipes;
     localStorage.setItem("allproducts",JSON.stringify(recipe));
     displayRecipes(recipe)
   });
}
fetchData();

function displayRecipes(reci) {
   let output="";
   reci.map((jk)=>{
    output +=`
      <div id="content">
        <img src="${jk.image}"/>
         <h1>${jk.name}</h1>
         <div id="mk">
          <h2>Cuisine:${jk.cuisine}</h2>
          <h3>Rating:${jk.rating}</h3>
         </div>
         <button onclick="viewDetails(${jk.id})">Details</button>
      </div>
    `
   });
   document.getElementById("recipeContianer").innerHTML=output;
}

document.getElementById("search")
.addEventListener("input", function (e) {
    let searchTerm = e.target.value.toLowerCase();
    let filteredRecipe = recipe.filter((v) => {
        return v.name.toLowerCase().includes(searchTerm)
        || v.cuisine.toLowerCase().includes(searchTerm)
        || v.mealType.join(" ").toLowerCase().includes(searchTerm);
    });

    displayRecipes(filteredRecipe);
});

 function viewDetails(id) {
    console.log(id);
    localStorage.setItem("recipeId",id);
    window.location.href="../Details/details.html"
 }