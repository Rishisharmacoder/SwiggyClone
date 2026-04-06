import { GrocerGridCards } from "../Utils/Grocery";
import GroceryCard from "./GroceryCard";

export default function GroceryOption() {
  return (
    <div className="w-[80%] container mx-auto mt-20">
      
      
      <h1 className="text-2xl font-bold mb-5">Shop groceries on Instamart</h1>

      <div className=" container mx-auto flex flex-nowrap overflow-x-auto mt-5 gap-3 scrollbar-hide">
        <div className="flex gap-6">
          {GrocerGridCards.map((GroceryData) => (
            <GroceryCard
              key={GroceryData.id}
              GroceryData={GroceryData}
            />
          ))}
        </div>
      </div>

    </div>
  );
}