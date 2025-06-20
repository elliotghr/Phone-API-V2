import { useEffect, useState } from "react";
import { Loader } from "./Loader";
import { Card } from "./Card";
import "./Card.css";

const API_URL = "https://phone-specs-api.vercel.app/top-by-interest";

export const CardContainer = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let res = await fetch(API_URL);
        if (!res.ok) {
          let err = new Error("Error en la petición Fetch");
          err.status = res.status || "00";
          err.statusText = res.statusText || "Ocurrió un error";
          throw err;
        }

        let data = await res.json();
        let phones = data.data.phones;

        phones.forEach(async (phone) => {
          let slug = phone.slug;
          res = await fetch(phone.detail);
          if (!res.ok) {
            let err = new Error("Error en la petición Fetch");
            err.status = res.status || "00";
            err.statusText = res.statusText || "Ocurrió un error";
            throw err;
          }
          const phoneData = await res.json();

          let phoneList = [];
          phoneList.push({
            name: phoneData.data.phone_name,
            image: phoneData.data.phone_images[0],
            brand: phoneData.data.brand,
            releaseDate: phoneData.data.release_date,
            detail: phone.detail,
            slug: slug,
          });
          setData((prevData) => [...prevData, ...phoneList]);
        });
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="card-container">
      {data.length > 0 ? (
        data.map((phone, index) => (
          <Card
            key={index}
            name={phone.name}
            image={phone.image}
            brand={phone.brand}
            releaseDate={phone.releaseDate}
            detail={phone.detail}
            slug={phone.slug}
          />
        ))
      ) : (
        <Loader></Loader>
      )}
    </div>
  );
};
