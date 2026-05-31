import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { db, auth } from "../../firebase";

import {
   doc,
  getDoc,
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

export default function AddReview() {

  const navigate =
    useNavigate();

  const { creatorId } =
    useParams();

  const [rating,
    setRating] =
    useState(5);

  const [comment,
    setComment] =
    useState("");

 const submitReview =
  async () => {

    if (!comment.trim())
      return;

    try {

      const userDoc =
        await getDoc(
          doc(
            db,
            "users",
            auth.currentUser!.uid
          )
        );

      const userData =
        userDoc.data();
      console.log("USER DOC:", userData);
console.log("NAME:", userData?.name);

      await addDoc(
        collection(
          db,
          "reviews"
        ),
        {
          creatorId,

          customerId:
            auth.currentUser?.uid,

          customerName:
            userData?.name ||
            "Customer",

          rating,

          comment,

          createdAt:
            serverTimestamp(),
        }
      );

      alert(
        "Review Added!"
      );

      navigate(-1);

    } catch (error) {

      console.log(error);

      alert(
        "Failed to add review"
      );
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">

    {/* HEADER */}
    <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white p-8 rounded-b-3xl shadow-lg">

      <h1 className="text-4xl font-bold mb-2">
        Add Review
      </h1>

      <p className="text-white/90">
        Share your experience with this creator
      </p>

    </div>

    <div className="p-6">

      <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-6">

        {/* RATING */}
        <label className="block text-lg font-semibold mb-3">
          Rating
        </label>

        <select
          value={rating}
          onChange={(e) =>
            setRating(Number(e.target.value))
          }
          className="
            w-full
            rounded-2xl
            border
            border-gray-200
            p-4
            mb-6
            focus:border-purple-500
            focus:outline-none
          "
        >
          <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
          <option value={4}>⭐⭐⭐⭐ Very Good</option>
          <option value={3}>⭐⭐⭐ Good</option>
          <option value={2}>⭐⭐ Fair</option>
          <option value={1}>⭐ Poor</option>
        </select>

        {/* COMMENT */}
        <label className="block text-lg font-semibold mb-3">
          Your Review
        </label>

        <textarea
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          rows={6}
          placeholder="Tell others about your experience..."
          className="
            w-full
            rounded-2xl
            border
            border-gray-200
            p-4
            focus:border-purple-500
            focus:outline-none
          "
        />

        {/* BUTTON */}
        <button
          onClick={submitReview}
          className="
            mt-6
            w-full
            h-14
            rounded-full
            bg-gradient-to-r
            from-purple-500
            via-pink-500
            to-orange-400
            text-white
            font-semibold
            shadow-lg
            hover:from-purple-600
            hover:via-pink-600
            hover:to-orange-500
            transition
          "
        >
          Submit Review
        </button>

      </div>

    </div>

  </div>
);
}