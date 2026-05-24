"use client";

import { use, useEffect, useState } from "react";

export default function ReservationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [reservation, setReservation] =
    useState<any>(null);

  const [timeLeft, setTimeLeft] =
    useState("");

  async function loadReservation() {
    const res = await fetch(
      `/api/reservations/${id}`
    );

    const data = await res.json();

    setReservation(data);

    const expiry = new Date(
      data.expiresAt
    ).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();

      const distance = expiry - now;

      if (distance <= 0) {
        setTimeLeft("Expired");

        clearInterval(interval);

        alert("Reservation expired");

        window.location.href = "/";

        return;
      }

      const minutes = Math.floor(
        distance / 1000 / 60
      );

      const seconds = Math.floor(
        (distance / 1000) % 60
      );

      setTimeLeft(
        `${minutes}m ${seconds}s`
      );
    }, 1000);
  }

  useEffect(() => {
    loadReservation();
  }, []);

  async function confirmReservation() {
    const res = await fetch(
      `/api/reservations/${id}/confirm`,
      {
        method: "POST",
      }
    );

    const data = await res.json();

    alert(
      data.status ||
        data.error ||
        "Confirmed"
    );

    window.location.href = "/";
  }

  async function cancelReservation() {
    const res = await fetch(
      `/api/reservations/${id}/release`,
      {
        method: "POST",
      }
    );

    const data = await res.json();

    alert(data.message || data.error);

    window.location.href = "/";
  }

  if (!reservation) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="bg-gray-900 p-10 rounded-2xl w-[500px] border border-gray-700">
        <h1 className="text-3xl font-bold mb-6">
          Reservation
        </h1>

        <div className="space-y-4">
          <p className="text-xl">
            Status:
            <span className="ml-2 font-bold text-blue-400">
              {reservation.status}
            </span>
          </p>

          <p className="text-lg">
            Time Left:
            <span className="ml-2 text-yellow-400">
              {timeLeft}
            </span>
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={confirmReservation}
            className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl"
          >
            Confirm Purchase
          </button>

          <button
            onClick={cancelReservation}
            className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}