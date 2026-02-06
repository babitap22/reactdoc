import { useEffect, useState } from "react";
import { ResturentCard } from "./ResturentCard";
import resList from "../Utils/mockdata";
import Shimmer from "./Shimmer";

const Body = () => {
  // const [restaurants, setRestaurants] = useState(resList);
  const [restaurants, setRestaurants] = useState(resList);
  const [searchText, setsearchText] = useState([]);
  const [filteredResturent, setfilteredResturent] = useState([])

  //   const arr =useState(resList);
  // const restaurants = arr[0];
  // const setRestaurants= arr[1]

  useEffect(() => {
    console.log("useEffect called");
  }, []);

  console.log("Body rendered");

  // const fetchData = async () => {
  //   const data = await fetch(
  //     "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.8669486&lng=74.882354&restaurantId=210245",
  //   );
  //   const json = await data.json();
  //   console.log(json);
  //   setListOfRestaurants(json?.data?.cards[2]?.data?.data?.cards);
  //   setfilteredResturent(json?.data?.cards[2]?.data?.data?.cards);
  // };

  // if(ListOfRestaurants ===0){
  //   return <h1>Loading....</h1>
  // }

  // conditional rendering

  if (restaurants = 0) {
    return <Shimmer />;
  }

  // return ListOfRestaurants.length===0 ? <Shimmer />:(
  return (
    <div className="body">
      <div className="filter">
        <div className="search">
          <input
            type="text"
            className="search-box"
            value={searchText}
            onChange={(e) => {
              setsearchText(e.target.value);
            }}
          />
          <button
            onClick={() => {
              console.log(searchText);

              const filterResturent = restaurants.filter((res) =>
                res.data.name.toLowerCase.includes(searchText),
              );

              setRestaurants(filterResturent)
            }}
          >Search</button>
        </div>
      </div>

      <button
        className="filter-btn"
        onClick={() =>
          setRestaurants(
            restaurants.filter((res) => Number(res.data.avgRating) > 4),
          )
        }
      >
        Top Rated Restaurant
      </button>

      <div className="res-all-card">
        {filteredResturent.map((restaurant) => (
          <ResturentCard key={restaurant.data.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
