import { useEffect, useState } from "react";
import { addProduct, updateProduct } from "../api/ProductApi";

export default function AddProduct({ refresh, editingProduct, clearEdit }) {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    imageUrl: "",
  });

  useEffect(() => {
    if (editingProduct) {
      setProduct(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingProduct) {
      await updateProduct(editingProduct.id, product);
      clearEdit();
    } else {
      await addProduct(product);
    }
    refresh();
    setProduct({ name: "", price: "", description: "", imageUrl: "" });
  };

  return (
    <div className="mb-8 bg-blue-50 p-6 rounded-xl shadow">
      <h3 className="text-xl font-semibold text-blue-700 mb-4">
        {editingProduct ? "✏ Edit Product" : "➕ Add Product"}
      </h3>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="name"
          value={product.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price"
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          name="imageUrl"
          value={product.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div className="flex gap-3 mt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            {editingProduct ? "✅ Update" : "➕ Add"}
          </button>

          {editingProduct && (
            <button
              type="button"
              onClick={clearEdit}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
            >
              ⛔ Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}


