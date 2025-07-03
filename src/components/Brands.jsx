import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useEffectHook } from "../hooks/useEffectHook";
import "./Brands.css";
import { Loader } from "./Loader";

export const Brands = () => {
  const [data, setData] = useState({});

  const API_URL = "https://phone-specs-api.vercel.app/brands";
  let response = useEffectHook(API_URL);

  useEffect(() => {
    if (response?.data) {
      const brands = {};
      response.data.forEach((brand) => {
        let brandCapital = brand.brand_name.charAt(0).toUpperCase();
        const bradData = {
          brand_name: brand.brand_name,
          detail: brand.detail,
          brand_slug: brand.brand_slug,
        };

        if (brandCapital in brands) {
          brands[brandCapital].push(bradData);
        } else {
          brands[brandCapital] = [bradData];
        }
      });
      setData(brands);
    }
  }, [response]);

  return (
    <div>
      <h1>Brands</h1>
      <div className="brands-container">
        <div className="brands-content">
          {Object.keys(data).length > 0 ? (
            Object.keys(data).map((key) => (
              <div key={key}>
                <h2>{key}</h2>
                <ul>
                  {data[key].map((brand, index) => (
                    <li key={index}>
                      <Link to={`/brands/${brand.brand_slug}`}>
                        <strong>{brand.brand_name}</strong>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <Loader></Loader>
          )}
        </div>
      </div>
    </div>
  );
};
