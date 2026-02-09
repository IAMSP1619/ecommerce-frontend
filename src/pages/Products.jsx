import { useState } from "react";
import AddProduct from "../components/AddProduct";
import ProductList from "../components/ProductList";

export default function Products() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingProduct, setEditingProduct] = useState(null);
  const refresh = () => setRefreshKey((prev) => prev + 1);
  const handleEdit = (product) => setEditingProduct(product);
  const clearEdit = () => setEditingProduct(null);

  return (
    <div className="min-h-screen bg-black p-6">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        Welcome to Ecommerce Application
      </h1>
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-lg">
        <AddProduct
          refresh={refresh}
          editingProduct={editingProduct}
          clearEdit={clearEdit}
        />

        <ProductList
          refreshKey={refreshKey}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
}
