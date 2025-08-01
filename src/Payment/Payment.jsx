import React, { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import PaymentForm from "./PaymentForms";
import ApplyScholarshipForm from "./ApplyScholarshipForm";

const stripePromise = loadStripe(import.meta.env.VITE_Payment_Key);

const Payment = () => {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState(null);

  const handlePaymentSuccess = (transactionId) => {
    setTransactionId(transactionId);
    setPaymentSuccess(true);
  };

  return (
    <div className="py-10 px-4">
      {!paymentSuccess ? (
        <Elements stripe={stripePromise}>
          <PaymentForm onPaymentSuccess={handlePaymentSuccess} />
        </Elements>
      ) : (
        <ApplyScholarshipForm transactionId={transactionId} />
      )}
    </div>
  );
};

export default Payment;
