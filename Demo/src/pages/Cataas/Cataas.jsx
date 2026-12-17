import React, { useState, useEffect } from "react";
import axios from "axios";
import CataasGreetings from "../../Components/CataasGreetings";
import CataasCards from "../../Components/CataasCards";

const Cataas = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUrl = "https://cataas.com";

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const apiResData = await axios.get(`${baseUrl}/api/cats?limit=12&skip=0`);
      console.log("Fetched Cataas data:", apiResData);

      const items = Array.isArray(apiResData.data) ? apiResData.data : [];
      setData(items);
    } catch (err) {
      console.error("Error fetching Cataas data:", err);
      setError("Failed to load cat cards.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Cataas Page</h1>
      <CataasGreetings
        pageTitle="Cataas"
        name="Raymark"
        cemail="author@example.com"
        bio="Cat lover"
        aboutme="Exploring the Cataas API"
      />
      {loading && <p>Loading cats...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && <CataasCards cataasData={data} baseUrl={baseUrl} />}
    </>
  );
};

export default Cataas;