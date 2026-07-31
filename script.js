const searchbox=document.querySelector('.searchbox');
const searchBtn=document.querySelector('.searchBtn');
const recipeContainer=document.querySelector('.recipe-container');
const recipedetailscontent=document.querySelector('.recipe-details-content');
const recipeCloseBtn=document.querySelector('.recipe-close-btn');

//function to get recipes
const fetchRecipes= async(query)=>{
    recipeContainer.innerHTML="<h3>Fetching Recipes...</h3>"
   const data= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
   const response= await data.json();

   recipeContainer.innerHTML="";
   response.meals.forEach(meal=>{
    const recipeDiv=document.createElement('div');
    recipeDiv.classList.add('recipe');
    recipeDiv.innerHTML=`
    <img src="${meal.strMealThumb}">
    <h3>${meal.strMeal}</h3>
    <p>${meal.strArea} Dish</p>
    <p>Category-${meal.strCategory}</p>
    `
    const button=document.createElement('button');
    button.textContent="View Recipe";
    recipeDiv.appendChild(button);
    
    //Adding eventlistner to recipe button
    button.addEventListener('click',()=>{
        openRecipePopup(meal);

    })

    recipeContainer.appendChild(recipeDiv);
   });
}


searchBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    const searchInput = searchbox.value.trim();
    fetchRecipes(searchInput);
    //console.log("Button Clicked");
});