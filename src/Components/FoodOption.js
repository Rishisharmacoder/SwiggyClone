import { imageGridCards } from "../Utils/FoodData";
import FoodCard from "./FoodCard";

export default function FoodOption() {
  return (
    <div className="w-[80%] container mx-auto mt-20">
      
      <h1 className="text-2xl font-bold mb-5">Order our best food options</h1>
      <div
        className="
          grid grid-rows-2
          grid-flow-col
          gap-x-6 gap-y-6
          overflow-x-auto
          scrollbar-hide
        "
      >
        {imageGridCards.map((foodData) => (
          <FoodCard key={foodData.id} foodData={foodData} />
        ))}
      </div>

    </div>
  );
}