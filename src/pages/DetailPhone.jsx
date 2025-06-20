import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { helpHttp } from "../helpers/helpHttp";
import { PhoneDetails } from "../components/PhoneDetails";
import { Loader } from "../components/Loader";
import { Message } from "../components/Message";

export const DetailPhone = () => {
  const [phoneData, setPhoneData] = useState(null);
  const [error, setError] = useState(null);
  const fetchApi = helpHttp();
  const { slug } = useParams();

  useEffect(() => {
    fetchApi.get(`https://phone-specs-api.vercel.app/${slug}`).then((res) => {
      if (!res.err) {
        const phoneDetails = res.data;
        const { phone_name, phone_images, brand, release_date } = phoneDetails;
        setPhoneData({
          name: phone_name,
          images: phone_images,
          brand: brand,
          releaseDate: release_date,
          storage: phoneDetails.storage || "Unknown",
          os: phoneDetails.os || "Unknown",
          dimension: phoneDetails.dimension || "Unknown",
          features: phoneDetails.features || {},
        });
      } else {
        console.error(`Error: ${res.statusText} (Status: ${res.status})`);
        setError(`Error: ${res.statusText} (Status: ${res.status})`);
      }
    });
  }, []);

  return (
    <main>
      {!phoneData && <Loader></Loader>}
      {phoneData && (
        <PhoneDetails
          name={phoneData.name}
          images={phoneData.images}
          brand={phoneData.brand}
          releaseDate={phoneData.releaseDate}
          storage={phoneData.storage}
          os={phoneData.os}
          dimension={phoneData.dimension}
          features={phoneData.features}
        ></PhoneDetails>
      )}
      {error && <Message msg={error} bgColor="red"></Message>}
    </main>
  );
};
