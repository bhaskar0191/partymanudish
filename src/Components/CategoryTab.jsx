import React,{useState} from 'react'
import { NavLink } from 'react-router-dom';

const Categires = () => {
    const [data, setData] = useState()


    const myvegfun = async() => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=veg`)
        const jsonData= await get.json()
        setData(jsonData.meals )
    }
    console.log(data)

    const mychikenfun = async() => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=chicken`)
        const jsonData= await get.json()
        setData(jsonData.meals)
    }
    console.log(data)

        const mycakefun = async() => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=cake`)
        const jsonData= await get.json()
        setData(jsonData.meals)
    }
    console.log(data)
    
    const mypizzafun = async() => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=pizza`)
        const jsonData= await get.json()
        setData(jsonData.meals)
    }
    console.log(data)

    const myburgerfun = async() => {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=burger`)
        const jsonData= await get.json()
        setData(jsonData.meals)
    }
    console.log(data)

    return (
        <center>
        <div className='categriesBtns'>
            <button type="submit" className="Btn Btn1" onClick={myvegfun}>Veg</button>
            <button type="submit" className="Btn Btn2" onClick={mychikenfun}> Chocken</button>
            <button type="submit" className="Btn Btn3" onClick={mycakefun}> Cake </button>
            <button type="submit" className="Btn Btn4" onClick={mypizzafun}>Pizza </button>
            <button type="submit" className="Btn Btn5" onClick={myburgerfun}>Burger </button>    
        </div>
        <div className="ItemContainer">
           {data && data.length > 0 ? (
               data.map((meal) => (
               <div 
                  key={meal.idMeal}
                  className="imgContainer"
                  style={{
                 margin: "10px", border : "1px solid #ccc", padding: "10px", width: "200px",display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center"}}>
                   <img src={meal.strMealThumb} alt={meal.strMeal}  className="img"/>
                   <p>{meal.strMeal}</p>
                    <button className="orderBtn">Order Now</button>
                    <NavLink to={`/recipe/${meal.idMeal}`} style={{ textDecoration: 'none' }} >
                    < button className="btn12" >View Recipe</button>
                    </NavLink>
               </div>
            ))
            ) : (
              <p></p>
            )}
        </div>

        </center>
    )
}
export default Categires