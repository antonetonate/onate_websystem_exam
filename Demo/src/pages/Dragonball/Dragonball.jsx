import { useState, useEffect } from "react";
import axios from "axios";
import DragonballGreetings from "../../Components/DragonballGreeting";
import DragonballCards from "../../Components/DragonballCards";

const Dragonball = () => {
  const [data, setData] = useState(null);
  const baseUrl = "https://dragonball-api.com/api";

  const fetchData = async () => {
    try {
      const apiResdata = await axios.get(`${baseUrl}/characters`);
      console.log("Fetched data:", apiResdata);
      setData(apiResdata.data.items);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Dragon Ball Page</h1>
      {/* <DragonballGreeting pageTitle="Dragonball" name="Raymark" /> */}
      <DragonballCards dragonballData={data} />
    </>
  );
};

export default Dragonball;