import { useEffect, useState } from "react";
import RestCard from "./Restcard";
import Shimmer from "./Shimmer";

export default function Restaurant() {
  const [RestData, setRestData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const ProxyServer = "https://cors-anywhere.herokuapp.com/";
      const swiggyApi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
      const response = await fetch(ProxyServer + swiggyApi);
      const data = await response.json();
      setRestData(
        data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
      );
    }
    fetchData();
  }, []);
  console.log(RestData);
  // Shimmer Effect
  if(RestData.length == 0)
    return <Shimmer/>

  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
      {RestData.map((restInfo) => (
        <RestCard key={restInfo.info.id} restInfo={restInfo}></RestCard>
      ))}
    </div>
  );
}
