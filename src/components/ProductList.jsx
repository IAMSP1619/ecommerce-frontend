import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/productApi";

export default function ProductList({ refreshKey, onEdit }) {
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
  const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    console.log(res.data);

    fetchProducts();
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">
        🛒 Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p,index) => (
          <div
            key={p.id}
            className="bg-yellow-300 border rounded-xl shadow hover:shadow-lg transition p-4"
          >
            <img src={p.imageUrl ? p.imageUrl.trim() : "https://via.placeholder.com/150"}
                 alt={p.name}
                 style={{ width: "100%", height: "150px", objectFit: "contain" }}
                 onError={(e) => {
                 console.log("Image failed to load for", p.imageUrl);
                 e.target.src = "https://via.placeholder.com/150";
            }}
            />

            <h4 className="font-semibold text-lg">{index + 1}.{p.name}</h4>
            <p className="text-sm text-gray-600">{p.description}</p>
            <p className="font-bold text-green-600 mt-1">₹ {p.price}</p>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => onEdit(p)}
                className="text-blue-600 hover:text-blue-800">
                ✏ Edit
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="text-red-600 hover:text-red-800 ">
                 🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
