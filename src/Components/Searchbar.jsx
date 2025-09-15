import React, {useState} from 'react'
import Caregire from './Categire'

const Searchbar = () => {
    const [data, setData] = useState()
    const [search, setSearch] =useState()
    const [mag, setMag] = useState("")

    const handleInputChange = (event) =>{
        setSearch(event.target.value);
    }
  
    const Myfun = async() => {
        if(search === ""){
            setMag("Please Enter The Dish Name")
            return
        }
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
        const jsonData= await get.json()
        setData(jsonData.meals)
    
    }
    console.log(data)
    return (
        <div>
            <input type="text" className="input" placeholder="Enter The Party Dish" onChange={handleInputChange} /> 
            <button  type="submit" className="searchbtn" onClick={Myfun}>Search</button>
            <h3 className='msg'>{mag}</h3>
         
            <Caregire detailes={data} />
       </div>
    )
}
export default Searchbar