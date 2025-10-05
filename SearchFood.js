import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import MenuCard from "./MenuCard";


export default function SearchFood(){
    
    const {id} = useParams();
    
    const [food,setFood] = useState("")
    const [RestData, setRestData] = useState([]);


    useEffect(()=>{
        
            async function fetchData() {
               
               const proxyServer = "https://cors-anywhere.herokuapp.com/"
               const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
               const response = await fetch(proxyServer+swiggyAPI);
               const data = await response.json();
               const tempData = data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
               const filterData = tempData.filter((items)=> 'title' in items?.card?.card)
               console.log(filterData);
               setRestData(filterData);
            }


           
              fetchData();
           
            
        },[])



return (
  <div>
    <div className="w-[80%] mx-auto mt-20">
      <input
        className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"
        placeholder="Search here"
        onChange={(e) => setFood(e.target.value)}
      />
    </div>

    <div className="w-[80%] mx-auto mt-20 ">
      {RestData?.map((menuItems) => {
        // filter inside itemCards based on search text
        const filteredItems = food
          ? menuItems?.card?.card?.itemCards?.filter((item) =>
              item?.card?.info?.name
                ?.toLowerCase()
                .includes(food.toLowerCase())
            )
          : menuItems?.card?.card?.itemCards;

        // if searching but nothing matched → skip this section
        if (food && (!filteredItems || filteredItems.length === 0)) return null;

        // pass filtered items into MenuCard
        return (
          <MenuCard
            key={menuItems?.card?.card?.title}
            menuItems={{ ...menuItems.card.card, itemCards: filteredItems }}
            selected={null}
          />
        );
      })}
    </div>
  </div>
);

}