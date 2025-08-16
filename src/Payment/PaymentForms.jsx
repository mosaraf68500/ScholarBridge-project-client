import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useParams } from "react-router";
import Swal from "sweetalert2";
import { motion } from "framer-motion";

const PaymentForm = ({ onPaymentSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { scholarshipId } = useParams();

  const [amount, setAmount] = useState(null);
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    axiosSecure
      .get(`/Scholarships/${scholarshipId}`)
      .then(({ data }) => {
        setAmount(data?.applicationFees || 0);
        setFetching(false);
      })
      .catch(() => {
        toast.error("Failed to fetch scholarship fee");
        setFetching(false);
      });
  }, [axiosSecure, scholarshipId]);

  useEffect(() => {
    if (amount > 0) {
      axiosSecure
        .post("/create-payment-intent", { amountInCents: amount * 100 })
        .then((res) => setClientSecret(res.data.clientSecret))
        .catch(() => toast.error("Failed to create payment intent"));
    }
  }, [amount, axiosSecure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    setLoading(true);
    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error: cardError } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (cardError) {
      toast.error(cardError.message);
      setLoading(false);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, { payment_method: { card } });

    if (confirmError) {
      toast.error(confirmError.message);
      setLoading(false);
      return;
    }

    if (paymentIntent?.status === "succeeded") {
      toast.success("Payment successful!");
      setLoading(false);
      Swal.fire({
        icon: "success",
        title: "Payment Successful",
        text: "Now you can apply for the scholarship!",
        confirmButtonColor: "#22A3D1",
        confirmButtonText: "Go to Apply Form",
      }).then((result) => {
        if (result.isConfirmed) {
          onPaymentSuccess(paymentIntent.id);
        }
      });
    }
  };

  if (fetching) {
    return <div className="text-center py-10 text-gray-600">Loading fee...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg"
    >
      <Toaster />
      <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">
        Scholarship Payment
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="p-4 border rounded-md shadow-sm focus-within:shadow-md transition-shadow duration-300">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#333",
                  "::placeholder": { color: "#888" },
                  fontFamily: "inherit",
                },
                invalid: { color: "#e60000" },
              },
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!stripe || !clientSecret || loading || !amount}
          className={`w-full py-3 rounded-lg font-semibold text-white text-lg shadow-md transition-all duration-300
            ${loading ? "bg-[#1b8bb8] cursor-not-allowed" : "bg-[#22A3D1] hover:bg-[#1b8bb8]"}`
          }
        >
          {loading ? "Processing..." : `Pay $${amount}`}
        </button>
      </form>

      <p className="mt-4 text-gray-500 text-sm text-center">
        Secure payment powered by <span className="font-semibold">Stripe</span>
      </p>
    </motion.div>
  );
};

export default PaymentForm;
