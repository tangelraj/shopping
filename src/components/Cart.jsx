import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, increaseQuantity, decreaseQuantity } from "../features/cartSlice";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="w-full max-w-md mx-auto mt-6 bg-white shadow-lg rounded-lg p-4">
      <h2 className="text-xl font-semibold text-center mb-4 text-gray-700">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500">Cart is empty.</p>
      ) : (
        <ul className="space-y-2">
          {cart.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-md"
            >
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-500">
                  ${item.price} × {item.quantity}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded-md"
                >
                  -
                </button>
                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded-md"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeItem(item.id))}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 font-bold text-gray-800 text-right">Total: ${total.toFixed(2)}</p>
    </div>
  );
};

export default Cart;
