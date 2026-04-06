import { useSelector, useDispatch } from "react-redux";
import { IncrementItems, DecrementItems } from "../Stored/CartSlicer";

export default function Checkout() {

  const items = useSelector(state => state.cartslice.items);
  const dispatch = useDispatch();

  // 🔹 Calculations
  const itemTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee = items.length ? 34 : 0;
  const gst = Math.round(itemTotal * 0.18);
  const toPay = itemTotal + deliveryFee + gst;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <div className="bg-white shadow p-5 text-xl font-bold">
        SECURE CHECKOUT
      </div>

      <div className="w-[90%] mx-auto mt-8 flex gap-10">

        {/* LEFT SIDE */}
        <div className="w-[65%] space-y-6">
          <Section title="Account" />
          <Section title="Delivery Address" />
          <Section title="Payment" />
        </div>

        {/* RIGHT SIDE – CART DATA */}
        <div className="w-[35%] bg-white p-6 rounded shadow">

          <h2 className="font-bold text-lg mb-4">Your Order</h2>

          {items.length === 0 && (
            <p className="text-gray-500">Your cart is empty</p>
          )}

          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center mb-4">

              <div className="flex gap-4">
                <img
                  className="w-16 h-16 rounded"
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_100,h_100/${item.imageId}`}
                />

                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-500">₹{item.price}</p>
                </div>
              </div>

              {/* ADD / + / - */}
              <div className="flex items-center gap-3 border px-3 py-1">
                <button onClick={() => dispatch(DecrementItems(item))}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(IncrementItems(item))}>+</button>
              </div>

            </div>
          ))}

          {/* BILL */}
          {items.length > 0 && (
            <>
              <hr className="my-4" />

              <BillRow label="Item Total" value={`₹${itemTotal}`} />
              <BillRow label="Delivery Fee" value={`₹${deliveryFee}`} />
              <BillRow label="GST & Charges" value={`₹${gst}`} />

              <hr className="my-4" />

              <div className="flex justify-between font-bold text-lg">
                <span>TO PAY</span>
                <span>₹{toPay}</span>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

/* 🔹 Small Components */

function Section({ title }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
  );
}

function BillRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm mb-2">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
