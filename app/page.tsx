"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  }

  async function reserve(productId: string, warehouseId: string) {
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        warehouseId,
        quantity: 1,
      }),
    });

    const data = await res.json();

    if (res.ok && data.id) {
      window.location.href = `/reservation/${data.id}`;
    } else {
      alert(data.error || "Not enough stock");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-10">
        Inventory Reservation System
      </h1>

      <div className="grid gap-6">
        {products.map((product: any) => (
          <div
            key={product.id}
            className="border border-gray-700 rounded-xl p-6 bg-gray-900"
          >
            <h2 className="text-2xl font-semibold mb-4">
              {product.name}
            </h2>

            {product.warehouses.map((warehouse: any) => (
              <div
                key={warehouse.warehouseId}
                className="flex items-center justify-between border-b border-gray-700 py-4"
              >
                <div>
                  <p className="text-lg">
                    {warehouse.warehouse}
                  </p>

                  <p className="text-gray-400">
                    Available Stock: {warehouse.available}
                  </p>
                </div>

                <button
                  onClick={() =>
                    reserve(product.id, warehouse.warehouseId)
                  }
                  disabled={warehouse.available <= 0}
                  className={`px-5 py-2 rounded-lg font-medium transition ${
                    warehouse.available > 0
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-gray-700 cursor-not-allowed"
                  }`}
                >
                  {warehouse.available > 0
                    ? "Reserve"
                    : "Out of Stock"}
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}