import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../features/cartSlice";

const products = [
  { id: 1, name: "Apple", price: 1 },
  { id: 2, name: "Banana", price: 0.5 },
  { id: 3, name: "Orange", price: 0.8 },
];

const ProductList = () => {
  const dispatch = useDispatch();

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center text-green-600">Products</h2>
      <ul className="space-y-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-md"
          >
            <span>{product.name} - ${product.price}</span>
            <button
              onClick={() => dispatch(addItem(product))}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md"
            >
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
