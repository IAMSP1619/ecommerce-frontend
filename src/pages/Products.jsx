import { useState } from "react";
import AddProduct from "../components/AddProduct";
import ProductList from "../components/ProductList";

export default function Products() {
  const [editingProduct, setEditingProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey(prev => prev + 1);

  return (
    <div className="min-h-screen bg-black p-6">
      <h1 className="text-3xl text-center text-blue-700 mb-6">Ecommerce Application</h1>

      <div className="bg-white p-6 rounded">
        <AddProduct
          editingProduct={editingProduct}
          clearEdit={() => setEditingProduct(null)}
          refresh={refresh}
        />
        <ProductList
          refreshKey={refreshKey}
          onEdit={setEditingProduct}
        />
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.reload();
        }}
        className="bg-red-500 text-white px-4 py-2 rounded float-right mt-4"
      >
        Logout
      </button>
    </div>
  );
}
