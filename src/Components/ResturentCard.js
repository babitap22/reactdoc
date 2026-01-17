import { CDN_URL } from "../Utils/constants";

export const ResturentCard = ({ resData }) => {
  const {
    name,
    cuisines,
    minDeliveryTime,
    address,
    avgRating,
    cloudinaryImageID,
  } = resData.data;

  return (
    <div className="resCard" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        className="resLogo"
        // src={`${CDN_URL}/${cloudinaryImageID}`}
        src={CDN_URL}
        alt={name}
      />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{address}</h4>
      <h4>{minDeliveryTime} mins</h4>
      <h4>⭐ {avgRating}</h4>
    </div>
  );
};
