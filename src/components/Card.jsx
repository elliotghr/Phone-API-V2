import React from "react";

export const Card = ({ name, image, brand, releaseDate }) => {
  return (
    <div className="card-content">
      <img
        src="https://fpoimg.com/200x150?text=Preview&bg_color=e6e6e6&text_color=8F8F8F"
        // src={image}
        alt=""
      />
      <h3>{name}</h3>
      <h4>{brand}</h4>
      <p>{releaseDate}</p>
      <button>Ver</button>
    </div>
  );
};
