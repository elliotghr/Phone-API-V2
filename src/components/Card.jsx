import React from "react";
import { useNavigate } from "react-router";

export const Card = ({ name, image, brand, releaseDate = null, slug }) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/phone/${slug}`);
  };

  return (
    <div className="card-content">
      <img
        src="https://fpoimg.com/200x150?text=Preview&bg_color=e6e6e6&text_color=8F8F8F"
        // src={image}
        alt=""
      />
      <h3>{name}</h3>
      <h4>{brand}</h4>
      {releaseDate && <p>{releaseDate}</p>}
      <button onClick={handleClick}>Ver</button>
    </div>
  );
};
