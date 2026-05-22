import React, { useState } from "react";
import PageHeader from "../components/PageHeader";
import productsData from "../data/products.json";
import { Link } from "react-router-dom";

export default function Products() {
  const [products] = useState(productsData);

  // FUNCTION ADD PRODUCT
  const handleAddProduct = () => {
    alert("Form Add Product Ditampilkan!");
  };

  return (
    
    <div id="products-page" className="bg-gray-50 min-h-screen">
      {/* HEADER */}
      <PageHeader
        title="Products"
        breadcrumb={["Dashboard", "E-commerce", "Product List"]}
      >
        {/* BUTTON */}
        <button
          onClick={handleAddProduct}
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold shadow-md hover:bg-green-700 transition"
        >
          + Add Products
        </button>
      </PageHeader>

      <div className="p-6">
        {/* TABLE */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            {/* TABLE HEAD */}
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="p-4 font-semibold text-gray-700">ID</th>
                <th className="p-4 font-semibold text-gray-700">Title</th>
                <th className="p-4 font-semibold text-gray-700">Code</th>
                <th className="p-4 font-semibold text-gray-700">Category</th>
                <th className="p-4 font-semibold text-gray-700">Brand</th>
                <th className="p-4 font-semibold text-gray-700">Price</th>
                <th className="p-4 font-semibold text-gray-700">Stock</th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 font-medium text-blue-600">
                    {product.id}
                  </td>

                  {/* TITLE BISA DIKLIK */}
                  <td className="p-4">
                    <Link
                      to={`/products/${product.id}`}
                      className="text-emerald-500 hover:text-emerald-700 hover:underline font-medium"
                    >
                      {product.tittle}
                    </Link>
                  </td>

                  <td className="p-4 text-gray-800">{product.code}</td>

                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                      {product.category}
                    </span>
                  </td>

                  <td className="p-4 text-gray-800">{product.brand}</td>

                  <td className="p-4 text-gray-800">
                    Rp {product.price.toLocaleString("id-ID")}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        product.stock > 15
                          ? "bg-green-100 text-green-700"
                          : product.stock > 5
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {product.stock} Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
