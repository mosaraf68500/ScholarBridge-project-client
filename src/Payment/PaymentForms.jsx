import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import { useParams } from "react-router";
import Swal from "sweetalert2";

const PaymentForm = ({ onPaymentSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { scholarshipId } = useParams(); // ✅ Corrected

  const [amount, setAmount] = useState(null);
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true); // For loader

  // ✅ Fetch application fee from scholarship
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

  // ✅ Create payment intent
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
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card },
      });

    if (confirmError) {
      toast.error(confirmError.message);
      setLoading(false);
      return;
    }
    if (paymentIntent?.status === "succeeded") {
      toast.success("Payment successful!");
      setLoading(false);

      // ✅ SweetAlert দেখাও
      Swal.fire({
        icon: "success",
        title: "Payment Successful",
        text: "Now you can apply for the scholarship!",
        confirmButtonText: "Go to Apply Form",
      }).then((result) => {
        if (result.isConfirmed) {
          onPaymentSuccess(paymentIntent.id); 
        }
      });
    }
  };

  // ✅ Show loader if fetching
  if (fetching) {
    return <div className="text-center py-10">Loading fee...</div>;
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-md shadow-md">
      <Toaster />
      <h2 className="text-xl font-semibold mb-4">Payment for Scholarship</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <CardElement className="p-2 border rounded-md" />
        <button
          type="submit"
          disabled={!stripe || !clientSecret || loading || !amount}
          className="btn btn-primary w-full"
        >
          {loading ? "Processing..." : `Pay $${amount}`}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
