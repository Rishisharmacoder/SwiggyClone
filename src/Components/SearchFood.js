import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { addItems, IncrementItems, DecrementItems } from "../Stored/CartSlicer";

export default function SearchFood() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cartslice.items);

  const [food, setFood] = useState("");
  const [RestData, setRestData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const proxyServer = "https://cors-anywhere.herokuapp.com/";
      const swiggyAPI = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;

      const response = await fetch(proxyServer + swiggyAPI);
      const data = await response.json();

      const tempData =
        data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

      setRestData(tempData);
    }
    fetchData();
  }, [id]);

  // 🔍 FILTER + DUPLICATE REMOVE
  const filteredFood =
    food.length < 2
      ? []
      : [
          ...new Map(
            RestData.flatMap(i => i?.card?.card?.itemCards || [])
              .filter(i =>
                i?.card?.info?.name
                  ?.toLowerCase()
                  .includes(food.toLowerCase())
              )
              .map(i => [i.card.info.id, i])
          ).values()
        ];

  function getQty(id) {
    return cartItems.find(item => item.id === id)?.quantity || 0;
  }

  return (
    <div className="w-[80%] mx-auto mt-20">
      <input
        className="w-full pl-10 py-4 text-2xl bg-gray-200 rounded-2xl border"
        placeholder="Search food..."
        value={food}
        onChange={(e) => setFood(e.target.value)}
      />

      <div className="mt-10 space-y-6">
        {filteredFood.map(item => {
          const info = item.card.info;
          const qty = getQty(info.id);

          return (
            <div
              key={info.id}
              className="flex justify-between items-center p-6 border rounded-xl shadow"
            >
              {/* LEFT */}
              <div className="flex gap-6">
                <img
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/${info.imageId}`}
                  className="w-36 h-28 rounded-lg object-cover"
                />

                <div>
                  <h2 className="text-2xl font-bold">{info.name}</h2>
                  <p className="text-gray-600">
                    {info.description || "No description"}
                  </p>
                  <p className="font-semibold mt-2">
                    ₹{(info.price || info.defaultPrice) / 100}
                  </p>
                </div>
              </div>

              {/* RIGHT */}
              {qty === 0 ? (
                <button
                  onClick={() => dispatch(addItems(info))}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg"
                >
                  ADD
                </button>
              ) : (
                <div className="flex items-center gap-4 bg-green-600 text-white px-4 py-2 rounded-lg">
                  <button
                    onClick={() => dispatch(DecrementItems(info))}
                    className="text-2xl"
                  >
                    −
                  </button>
                  <span className="text-xl">{qty}</span>
                  <button
                    onClick={() => dispatch(IncrementItems(info))}
                    className="text-2xl"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
