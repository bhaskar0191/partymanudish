import { useState } from "react";
import { useParams } from 'react-router-dom'

const RecipeInfo = () => {
    const { mealid } = useParams();
    const [info, setInfo] = useState()

    const getInfo = async () => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`)
        const jsonData = await get.json()
        console.log(jsonData.meals[0])
        setInfo(jsonData.meals[0])
    }
    if (info !== " ") {
        getInfo()
    }

    return (
       <div className="recipeincontainer">
           { !info ? "Data Not Found" :
            <div className="recipeinfo">
             <img src={info.strMealThumb} alt="img" className="img" />
             <div className="info">
                <h1>Recipe Datails</h1>
                <button className="btn12">{info.strMeal}</button>
                <h4>Instruction's</h4>
                <p className="name">{info.strInstructions}</p>
            </div>
            </div>
            }
       </div>

    )
}
export default RecipeInfo