import React, { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

export const ResturentMenu = () => {
    const[resInfo, setresInfo]=useState(null)

useEffect (() =>{
    fetchMenu()
},[])


const fetchMenu = async () => {
    const data = await fetch("https://api.example.com/menu");
    const json= await data.json();
    console.log(json)
}


  return resInfo =null ? (
    <Shimmer />
  ): (
    <>
      <div className="">
        <h1>Name of the Resturent</h1>
        <h2>Menu</h2>
      </div>

      <ul>
        <li>Biriyani</li>
        <li>Burger</li>
        <li>Cake</li>
      </ul>
    </>
  );
};
