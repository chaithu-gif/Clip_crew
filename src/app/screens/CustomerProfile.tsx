import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import { db } from "../../firebase";

import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";

export default function CustomerProfile() {

  const {
    id,
    bookingId,
  } = useParams();

  const navigate =
    useNavigate();

  const [customer,
    setCustomer] =
    useState<any>(null);

  const [bookingStatus,
    setBookingStatus] =
    useState("pending");

  const updateBookingStatus =
    async (
      status: string
    ) => {

      if (!bookingId)
        return;

      await updateDoc(
        doc(
          db,
          "bookings",
          bookingId
        ),
        {
          status,
        }
      );

      setBookingStatus(
        status
      );

      alert(
        `Booking ${status}`
      );
    };

  useEffect(() => {

    const fetchData =
      async () => {

        if (!id) return;

        try {

          // Customer Data
          const customerRef =
            await getDoc(
              doc(
                db,
                "users",
                id
              )
            );

          if (
            customerRef.exists()
          ) {

            setCustomer(
              customerRef.data()
            );

          }

          // Booking Data
          if (
            bookingId
          ) {

            const bookingRef =
              await getDoc(
                doc(
                  db,
                  "bookings",
                  bookingId
                )
              );

            if (
              bookingRef.exists()
            ) {

              setBookingStatus(
                bookingRef.data()
                  .status ||
                  "pending"
              );

            }
          }

        } catch (error) {

          console.log(
            error
          );

        }
      };

    fetchData();

  }, [id, bookingId]);

  if (!customer) {

    return (

      <div className="p-6">

        Loading...

      </div>

    );
  }

  return (

    <div className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">

        <img
          src={
            customer.profileImage
          }
          alt={
            customer.name
          }
          className="w-24 h-24 rounded-full object-cover mx-auto"
        />

        <h1 className="text-2xl text-center mt-4">

          {customer.name}

        </h1>

        <p className="text-center text-gray-500">

          {customer.email}

        </p>

        <p className="text-center mt-2">

          Role:
          {" "}
          {customer.role}

        </p>

        {/* ACTIONS */}

        {bookingStatus ===
        "pending" ? (

          <div className="flex gap-2 mt-6">

            <button
              onClick={() =>
                navigate(
                  "/creator-messages"
                )
              }
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
            >
              Chat
            </button>

            <button
              onClick={() =>
                updateBookingStatus(
                  "accepted"
                )
              }
              className="flex-1 bg-green-600 text-white py-2 rounded-lg"
            >
              Accept
            </button>

            <button
              onClick={() =>
                updateBookingStatus(
                  "rejected"
                )
              }
              className="flex-1 bg-red-600 text-white py-2 rounded-lg"
            >
              Reject
            </button>

          </div>

        ) : bookingStatus ===
          "accepted" ? (

          <div className="mt-6">

            <p className="text-green-600 font-medium text-center mb-4">

              Booking Accepted ✅

            </p>

            <button
              onClick={() =>
                navigate(
                  "/creator-messages"
                )
              }
              className="w-full bg-blue-600 text-white py-2 rounded-lg"
            >
              Chat
            </button>

          </div>

        ) : (

          <div className="mt-6">

            <p className="text-red-600 font-medium text-center">

              Booking Rejected ❌

            </p>

          </div>

        )}

      </div>

    </div>

  );
}