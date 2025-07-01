import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useEffectHook } from "../hooks/useEffectHook";
import { Card } from "./Card";
import "./Brands.css";
import "./Card.css";

export const BrandDetails = () => {
  const [data, setData] = useState([]);
  let { slug } = useParams();

  const API_URL = `https://phone-specs-api.vercel.app/brands/${slug}`;
  const response = useEffectHook(API_URL);

  useEffect(() => {
    if (response?.data?.phones) setData(response.data.phones);
  }, [response]);

  return (
    <div>
      <h1>Brand details</h1>
      <div className="card-container">
        {data &&
          data.map((brand, index) => (
            <Card
              key={index}
              name={brand.phone_name}
              image={brand.image}
              slug={brand.slug}
            ></Card>
          ))}
      </div>
    </div>
  );
};
