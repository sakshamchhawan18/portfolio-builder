import { useEffect } from "react";
import axios from "axios";

const Checkout = () => {
  const handlePayment = async () => {
    const { data } = await axios.post("/api/razorpay");
    const options = {
      key: "RAZORPAY_KEY",
      amount: data.amount,
      currency: "INR",
      name: "Portfolio Builder",
      description: "Purchase Your Portfolio",
      order_id: data.id,
      handler: async (response) => {
        console.log("Payment Success:", response);
        window.location.href = "/download";
      },
    };
    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return <button onClick={handlePayment} className="bg-blue-500 text-white p-3">Pay ₹199</button>;
};

export default Checkout;
