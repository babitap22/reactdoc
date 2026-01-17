import { useState } from "react";
import { ResturentCard } from "./ResturentCard";
import resList from "../Utils/mockdata";

const Body = () => {
  const [restaurants, setRestaurants] = useState(resList);


  //   const arr =useState(resList);
// const restaurants = arr[0];
// const setRestaurants= arr[1]

  return (
    <div className="body">
      <button
        className="filter-btn"
        onClick={() =>
          setRestaurants(restaurants.filter((res) => Number(res.data.avgRating) > 4))
        }
      >

        Top Rated Restaurant
      </button>

      <div className="res-all-card">
        {restaurants.map((restaurant) => (
          <ResturentCard key={restaurant.data.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
