"use server";

// No-JS fallback for the booking form (kit Part 9.1): validates with the same
// shared function and redirects to the same wa.me URL.
import { redirect } from "next/navigation";
import { readBookingForm, bookingWhatsappUrl } from "./booking";

export async function bookAction(formData: FormData) {
  // honeypot: filled by bots only; ignore silently
  if (formData.get("company")) redirect("/contact/#book");
  const { values, errors } = readBookingForm(formData);
  if (Object.keys(errors).length) redirect("/contact/#book");
  redirect(bookingWhatsappUrl(values));
}
