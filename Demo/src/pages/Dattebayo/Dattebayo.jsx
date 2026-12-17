
import { useEffect, useState } from "react";
import axios from "axios";
import DattebayoCards from "../../Components/DattebayoCards";

const Dattebayo = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUrl = "https://dattebayo-api.onrender.com";

  const fetchData = async () => {
    try {
      setLoading(true);

      const apiResData = await axios.get(
        `${baseUrl}/characters`
      );

      const list =
        apiResData.data?.characters ||
        apiResData.data?.items ||
        apiResData.data ||
        [];

      console.log(
        "Character Images:",
        list.map((character) => ({
          name: character.name,
          images: character.images
        }))
      );

      setData(list);
      setError(null);

    } catch (err) {
      console.error("Error fetching Dattebayo data:", err);
      setError("Failed to load Dattebayo characters.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Dattebayo Page</h1>

      {loading && <p>Loading characters...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <DattebayoCards dattebayoData={data} />
      )}
    </>
  );
};

export default Dattebayo;
