import React from "react";
import MenuCard from "./MenuCard";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import RestCard from "./Restcard";
import {Link} from "react-router"


export default function ResturantMenu() {
    
    let { id } = useParams();
     const [RestData, setRestData] = useState([]);
     const [selected,setSelected] = useState(null);

    
        useEffect(()=>{
        
         async function fetchData() {
            
            const proxyServer = "https://cors-anywhere.herokuapp.com/"
            const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
            const response = await fetch(proxyServer+swiggyAPI);
            const data = await response.json();
             const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
            const filterData = tempData?.filter((items)=> 'title' in items?.card?.card)
           setRestData(filterData);
         }
    
         fetchData();
        },[])
        
       
    return(
        <>
         <div className="w-[80%] mx-auto mt-20 mb-20">
          <Link to={`/city/delhi/${id}/search`}>
          <p className="w-full text-center py-4 rounded-4xl bg-gray-200 text-2xl">Search for Dishes</p>
          </Link>
        </div>  
        <div className="w-[80%] mx-auto mt-15 mb-10">
          <button className={`text-xl mr-2 px-8 py-2 border rounded-2xl  ${selected==="veg"? "bg-green-600": "bg-gray-300"}`} onClick={()=>setSelected(selected === "veg"?null:"veg")}>veg</button>
          <button className={`text-xl  py-2 px-4 border rounded-2xl  ${selected==="non-veg"? "bg-red-600": "bg-gray-300"}`} onClick={()=>setSelected(selected === "non-veg"?null:"non-veg")}>non-veg</button>
        </div>
         <div className="w-[80%] mx-auto mt-20 ">
                    
                    {
                        RestData.map((menuItems)=><MenuCard key={menuItems?.card?.card?.title} menuItems={menuItems?.card?.card} selected = {selected}></MenuCard>)
                    }
        
         </div>
            
        </>
    )
}