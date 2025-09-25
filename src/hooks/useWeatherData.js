import { useState, useEffect } from "react";
import axios from "axios";

export const useWeatherData = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) return;

    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await axios.get(url);
        setData(response.data);
      } catch (err) {
        setError("City not found or API error.");
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};
