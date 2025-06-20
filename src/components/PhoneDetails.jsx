import React from "react";
import "./PhoneDetails.css";

export const PhoneDetails = ({
  name,
  images,
  brand,
  releaseDate,
  storage,
  os,
  dimension,
  features = {},
}) => {
  return (
    <>
      <article className="phone-details">
        <h2>{name} Details</h2>
        <p>Here you can find detailed information about the phone.</p>
        <img
          src="https://fpoimg.com/400x350?text=Preview&bg_color=e6e6e6&text_color=8F8F8F"
          // src={images}
          alt=""
        />
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Brand</td>
              <td>{brand}</td>
            </tr>
            <tr>
              <td>Model</td>
              <td>{name}</td>
            </tr>
            <tr>
              <td>Release Date</td>
              <td>{releaseDate}</td>
            </tr>
            <tr>
              <td>Storage</td>
              <td>{storage}</td>
            </tr>
            <tr>
              <td>Os</td>
              <td>{os}</td>
            </tr>
            <tr>
              <td>Dimension</td>
              <td>{dimension}</td>
            </tr>
          </tbody>
        </table>
      </article>
    </>
  );
};
