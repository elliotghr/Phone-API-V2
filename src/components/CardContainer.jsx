import { useEffect, useState } from "react";
import { Loader } from "./Loader";
import { Card } from "./Card";
import "./Card.css";
import { helpHttp } from "../helpers/helpHttp";

const API_URL = "https://phone-specs-api.vercel.app/top-by-interest";

export const CardContainer = ({ data, setData }) => {
  const fetchApi = helpHttp();

  useEffect(() => {
    fetchApi
      .get(API_URL)
      .then((res) => {
        // Verificar si la respuesta es correcta
        if (!res.err) {
          if (res.data.phones.length === 0) {
            throw new Error("No phones found in the response.");
          }
          return res.data.phones;
        } else {
          throw new Error(`Error: ${res.statusText} (Status: ${res.status})`);
        }
      })
      .then((phones) => {
        // Crear una lista de promesas para obtener los detalles de cada teléfono
        return Promise.all(
          phones.map((phone) => {
            return fetchApi.get(phone.detail).then((phoneData) => {
              try{
                return {
                  image: phoneData.data.phone_images[0],
                  name: phoneData.data.phone_name,
                  brand: phoneData.data.brand,
                  releaseDate: phoneData.data.release_date,
                  slug: phone.slug,
                };
              }catch(error){
                return undefined; // Retornar undefined si hay un error
              }

            });
          })
        );
      })
      .then((phonesList) => {
        // Filtrar los teléfonos que no son undefined
        // Esto es necesario porque algunos teléfonos pueden no tener detalles disponibles
        phonesList = phonesList.filter((phone) => phone !== undefined);
        // Asignar la lista de teléfonos al estado
        setData(phonesList);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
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
            slug={phone.slug}
          />
        ))
      ) : (
        <Loader></Loader>
      )}
    </div>
  );
};
