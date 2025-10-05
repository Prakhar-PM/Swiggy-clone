import React from "react";
import { Link } from "react-router";


export default function RestHeader(){

    return(
        <div className="m-0 h-20 w-full flex justify-between items-center  border-transparent z-20 shadow-lg fixed top-0 bg-white px-0 right-0 left-0">
            <div className="  text-5xl font-bold text-orange-400">
                <Link to = {"/"}>
                Swiggy
                </Link>  
            </div>
            <div className = "  text-2xl text-bold justify-between border-gray-300">
            <a className="border border-white px-5 py-3 rounded-xl" target="_blank" href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
                <a className="border border-white px-5 py-3 rounded-xl"target="_blank" href="https://www.swiggy.com/corporate/">Sign in</a>
                <a className="border border-white px-5 py-3 rounded-xl" target="_blank" href="https://www.swiggy.com/corporate/">Get The App</a>
                <a className="border border-white px-5 py-3 rounded-xl"target="_blank" href="https://www.swiggy.com/support">Help</a>
                <button className="border border-black  px-5 py-3 rounded-xl">
                    Search
                    </button>
                <button className=" px-5 py-3 rounded-xl">Cart</button>
                    
            </div>
        </div>
    )
}