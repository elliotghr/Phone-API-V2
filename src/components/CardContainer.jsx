import { useEffect, useState } from "react";
import { Loader } from "./Loader";
import { Card } from "./Card";
import "./Card.css";
import { helpHttp } from "../helpers/helpHttp";
import { Message } from "./Message";

export const CardContainer = ({ url, handleRecentPhones }) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const fetchApi = helpHttp();

  useEffect(() => {
    fetchApi
      .get(url)
      .then((res) => {
        // Verificar si la respuesta es correcta
        if (res.err) {
          throw {
            msg: res?.error || "No phones found or invalid response status",
            bgColor: "#dc3545",
          };
        }
        // Verificar si la respuesta contiene datos de teléfonos
        if (res.data.phones.length === 0 || !res.status) {
          throw {
            msg: res?.error || "No phones found or invalid response status",
            bgColor: "#dc3545",
          };
        }
        return res.data.phones;
      })
      .then((phones) => {
        // Crear una lista de promesas para obtener los detalles de cada teléfono
        return Promise.all(
          phones.map((phone) => {
            return fetchApi.get(phone.detail).then((phoneData) => {
              try {
                return {
                  image: phoneData.data.phone_images[0],
                  name: phoneData.data.phone_name,
                  brand: phoneData.data.brand,
                  releaseDate: phoneData.data.release_date,
                  slug: phone.slug,
                };
              } catch (error) {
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
        setError(error);
      });
  }, []);

  return (
    <div className="card-container">
      {error ? (
        <Message msg={`Error: ${error.msg}`} bgColor={error.bgColor} />
      ) : data.length > 0 ? (
        data.map((phone, index) => (
          <Card
            key={index}
            name={phone.name}
            image={phone.image}
            brand={phone.brand}
            releaseDate={phone.releaseDate}
            slug={phone.slug}
            handleRecentPhones={handleRecentPhones}
          />
        ))
      ) : (
        <Loader />
      )}
    </div>
  );
};
