import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Review your bag and shipping details. This is a demo checkout — no payment is taken.",
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
