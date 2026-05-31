import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { db, auth } from "../../firebase";

import {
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
            auth.currentUser?.displayName ||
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
    };

  return (
    <div className="min-h-screen p-6">

      <h1 className="text-2xl mb-6">
        Add Review
      </h1>

      <select
        value={rating}
        onChange={(e) =>
          setRating(
            Number(
              e.target.value
            )
          )
        }
        className="border p-3 rounded-lg w-full mb-4"
      >
        <option value={5}>
          ⭐⭐⭐⭐⭐
        </option>

        <option value={4}>
          ⭐⭐⭐⭐
        </option>

        <option value={3}>
          ⭐⭐⭐
        </option>

        <option value={2}>
          ⭐⭐
        </option>

        <option value={1}>
          ⭐
        </option>
      </select>

      <textarea
        value={comment}
        onChange={(e) =>
          setComment(
            e.target.value
          )
        }
        className="border w-full p-3 rounded-lg"
        rows={5}
        placeholder="Write review..."
      />

      <button
        onClick={
          submitReview
        }
        className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Submit Review
      </button>

    </div>
  );
}