import "../App.css";
import react from"react";

import { getRecipeFromMistral } from "./api.js" 

import Recipe from "./clouderecipe.jsx";
import Ingredients from "./ingredients.jsx";

export default function Content(){
    let [ingredients,setIngredients] = react.useState([]);

    let [recipe,setRecipe] = react.useState(false);
    

    async function getRecipe(){
        const generateRecipe =  await getRecipeFromMistral(ingredients);
        setRecipe(generateRecipe);
    } 

    const ingredientList = ingredients.map(ingredient => (
        <li  >{ingredient}</li>
    )) 

    function handlesubmit(FormData){

        const newIngredient = FormData.get("ingredient")
        if (newIngredient.trim() !== "") {
            setIngredients(prev => [...prev, newIngredient]);
        }
    }
    

    return (
        <main>
        <form action={handlesubmit} >
            <input   
            type="text" 
            placeholder="Add the Ingredients" 
            aria-label="add the ingredient"
            name = "ingredient"/>
            <button type="submit">+ Add Ingredient</button>
        </form>

        {ingredients.length > 0 && <Ingredients ingredients={ingredients} getRecipe = {getRecipe} />}

            {recipe && <Recipe recipe={recipe} />}
        </main>
    )
}

