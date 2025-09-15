import React from "react";
import Categires from "./CategoryTab";
import { NavLink } from 'react-router-dom';


const Caregire = ({ detailes }) => {

    return (
        <div className="catagireContainer">
        <Categires />
        <div className="catagirecard">
            <h1 className="heading">Catagire</h1>
            {!detailes ? "" : detailes.map((curItem) => {
                return (
                    <div className="imgContainer">
                       <img src={curItem.strMealThumb} alt="img" className="img" />
                       <p className="name">{curItem.strMeal}</p>
                       <button className="orderBtn">Order Now</button>
                       <NavLink to={`/recipe/${curItem.idMeal}`} style={{ textDecoration: 'none' }} >
                          <button className="btn12" >View Recipe</button>
                       </NavLink>
                    </div> 
                )
            })
            
        }   
        </div>  
        </div>    
    )
}
export default Caregire