import { useEffect, useState } from "react";
import axios from "axios";
import DattebayoGreetings from "../../Components/DattebayoGreeting";
import DattebayoCards from "../../Components/DattebayoCards";
import jiraiyaImage from "../../assets/jiraiya.svg";

const FALLBACK_IMAGES = {
  jiraiya: jiraiyaImage,
};

const Dattebayo = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUrl = "https://dattebayo-api.onrender.com";

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const apiResData = await axios.get(`${baseUrl}/characters`);
        console.log("Fetched Dattebayo data:", apiResData);

        const rawList =
          apiResData.data?.characters ??
          apiResData.data?.items ??
          apiResData.data?.data ??
          (Array.isArray(apiResData.data) ? apiResData.data : []);

        const normalizedCharacters = rawList.map((character) => {
          const matchedFallback =
            FALLBACK_IMAGES[character.name?.trim().toLowerCase()];

          const apiImage = Array.isArray(character.images)
            ? character.images.find(
                (img) => typeof img === "string" && img.trim()
              )
            : character.image || "";

          return {
            ...character,
            image: matchedFallback || apiImage || jiraiyaImage,
          };
        });

        if (isMounted) {
          setData(normalizedCharacters);
          console.log("Sample character object:", rawList[0]);
        }
      } catch (err) {
        console.error("Error fetching Dattebayo data:", err);
        if (isMounted) {
          setError("Could not load Dattebayo characters.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

   return (
    <>
      <h1>Dattebayo Page</h1>
      {data && <DattebayoCards dattebayoData={data} />}
    </>
  );
};

export default Dattebayo;