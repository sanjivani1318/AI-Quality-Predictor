import { useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

const useAqiData = (city) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAQIData = async () => {
    if (!city) return;

    try {
      setLoading(true);
      setError(null);

      const res = await API.post("/predictions", {
        city,
        days: 7
      });

      setData(res.data);
    } catch (err) {
      console.error(err);
      setError("Unable to fetch AQI data");
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchAQIData };
};

export default useAqiData;
