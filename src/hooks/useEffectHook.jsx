import React, { useEffect, useState } from "react";
import { helpHttp } from "../helpers/helpHttp";

export const useEffectHook = (url) => {
  const [data, setData] = useState(null);
  let fetchApi = helpHttp();

  useEffect(() => {
    fetchApi
      .get(url)
      .then((res) => {
        // Verificar si la respuesta es correcta
        if (!res.err) {
          setData(res);
        } else {
          throw new Error(`Error: ${res.statusText} (Status: ${res.status})`);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [url]);

  return data;
};