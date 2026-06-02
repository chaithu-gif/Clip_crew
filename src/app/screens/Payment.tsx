import { useNavigate, useParams } from "react-router-dom";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";

export default function Payment() {

  const { bookingId } =
    useParams();

  const navigate =
    useNavigate();

  const confirmPayment =
    async () => {

      await updateDoc(
        doc(
          db,
          "bookings",
          bookingId!
        ),
        {
          paymentStatus:
            "paid",

          paymentId:
            "TEST123",

          status:
            "confirmed",
        }
      );

      alert(
        "Payment Successful"
      );

      navigate(
        "/customer-dashboard"
      );
    };

  return (

    <div className="min-h-screen flex flex-col items-center justify-center p-6">

      <h1 className="text-3xl font-bold mb-6">

        Scan & Pay

      </h1>

      <img
        src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=ClipCrewDemoPayment"
        alt="QR Code"
        className="border rounded-xl"
      />

      <p className="mt-4 text-gray-600">

        Demo Payment QR

      </p>

      <button
        onClick={confirmPayment}
        className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
      >

        I've Paid

      </button>

    </div>

  );
}