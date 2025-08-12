import React, { useState, useRef, useEffect } from "react";
import { useParams } from "react-router";
import { useEffectHook } from "../hooks/useEffectHook";
import { Card } from "./Card";
import { helpHttp } from "../helpers/helpHttp";
import { Loader } from "./Loader";
import "./Brands.css";
import "./Card.css";

export const BrandDetails = ({ handleRecentPhones }) => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1); // Estado para la página actual
  const [loading, setLoading] = useState(true); // Estado para el loading
  const [stopIntersection, setStopIntersection] = useState(false); // Estado para detener la intersección
  const intersectionRef = useRef(null); // Referencia para el elemento
  const fetchApi = helpHttp();

  let { slug } = useParams();

  const API_URL = `https://phone-specs-api.vercel.app/brands/${slug}`;
  const response = useEffectHook(API_URL);

  useEffect(() => {
    if (response?.data?.phones) {
      // Crear una lista de promesas para obtener los detalles de cada teléfono
      let phonesInfo = response.data.phones.map((phone) => {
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
            return undefined; // Retornar undefined si hay un error para filtrar después
          }
        });
      });

      Promise.all(phonesInfo).then((phonesList) => setData(phonesList));
    }
  }, [response]);

  useEffect(() => {
    const handleIntersect = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log(page);
          if (stopIntersection) {
            observer.unobserve(intersectionRef.current); // Deja de observar si no hay más datos
            return; // Detiene la intersección si no hay más datos
          }

          setLoading(true); // Activa el loading al iniciar la carga de más datos
          fetch(
            `https://phone-specs-api.vercel.app/brands/${slug}?page=${page + 1}`
          )
            .then((res) => {
              return res.json();
            })
            .then((newData) => {
              if (newData?.data?.phones && newData.data.phones.length != 0) {
                // Crear una lista de promesas para obtener los detalles de cada teléfono
                let phonesInfo = newData.data.phones.map((phone) => {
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
                      return undefined; // Retornar undefined si hay un error para filtrar después
                    }
                  });
                });

                setPage((prevPage) => prevPage + 1); // Incrementa la página
                Promise.all(phonesInfo).then((phonesList) =>
                  setData((prevData) => [...prevData, ...phonesList])
                );
              } else {
                setStopIntersection(true); // Detiene la intersección si no hay más datos
              }
            })
            .catch((error) => {
              console.error("Error fetching more data:", error);
            })
            .finally(() => {
              setLoading(false); // Desactiva el loading al finalizar la carga de datos
            });
        }
      });
    };

    const options = {
      root: null,
      rootMargin: "200px",
      threshold: 1.0,
    };

    const observer = new IntersectionObserver(handleIntersect, options);
    if (intersectionRef.current) {
      observer.observe(intersectionRef.current);
    }

    return () => {
      if (intersectionRef.current) {
        observer.unobserve(intersectionRef.current);
      }
    };
  }, [page]);

  const style = {
    width: "100%",
    height: "10px",
  };

  const style_loader = {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div>
      <h1>Brand details</h1>
      <div className="card-container">
        {data &&
          data.map((brand, index) => (
            <Card
              key={index}
              name={brand.name}
              image={brand.image}
              brand={brand.brand}
              releaseDate={brand.releaseDate}
              slug={brand.slug}
              handleRecentPhones={handleRecentPhones}
            ></Card>
          ))}
        <div style={style_loader}>{loading && <Loader />}</div>
      </div>
      <div ref={intersectionRef} style={style} className="intersection"></div>
    </div>
  );
};
