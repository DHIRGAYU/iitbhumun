import React, { useState } from "react";
import { createClient, type User } from "@supabase/supabase-js";
import QRCode from "react-qr-code";

const SUPABASE_URL = "https://oauanxichcsmshpzhfdb.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hdWFueGljaGNzbXNocHpoZmRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwMjU3NTEsImV4cCI6MjA3NTYwMTc1MX0.6Q6deCwHsaVIXkQtru1TGa_Q8npLHec5PWa4Zrn31qE";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  accessToken: async () => null,
});

interface PaymentRecord {
  name: string;
  email: string;
  phone: string;
  category: string;
  amount: number;
  screenshot_url: string;
  id_card_url: string;
  coupon_code?: string;
}

const Payment: React.FC<{ user: User; email: string }> = ({ user, email }) => {
  const [category, setCategory] = useState<string>("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [idCard, setIdCard] = useState<File | null>(null);
  const [couponCode, setCouponCode] = useState<string>("");
  const [uploading, setUploading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const categories: Record<string, number> = {
    outsider: 1799,
    bhu: 1199,
    iit: 699,
  };

  const amount = categories[category];

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (uploading) return;
    const form = e.currentTarget;

    if (!screenshot || !idCard || !amount) {
      setMessage("Select a category and upload both your payment screenshot and ID card.");
      return;
    }

    try {
      setUploading(true);
      setMessage("");

      // Upload Payment Screenshot
      const screenshotName = `${Date.now()}_${screenshot.name}`;
      const screenshots = supabase.storage.from("payment_screenshots");
      const { data: savedScreenshot, error: screenshotError } = await screenshots.upload(screenshotName, screenshot);

      if (screenshotError) throw screenshotError;

      const screenshotUrl = screenshots.getPublicUrl(savedScreenshot.path).data.publicUrl;

      // Upload ID Card
      const idCardName = `${Date.now()}_${idCard.name}`;
      const idCards = supabase.storage.from("id_cards");
      const { data: savedId, error: idError } = await idCards.upload(idCardName, idCard);

      if (idError) throw idError;

      const idCardUrl = idCards.getPublicUrl(savedId.path).data.publicUrl;

      // Prepare Data for Database
      const paymentData: PaymentRecord = {
        name: user.user_metadata?.full_name || "Anonymous",
        email,
        phone: user.phone || user.user_metadata?.phone || "N/A",
        category,
        amount,
        screenshot_url: screenshotUrl,
        id_card_url: idCardUrl,
        coupon_code: couponCode.trim(),
      };

      const { error: dbError } = await supabase.from("payments").insert([paymentData]);

      if (dbError) throw dbError;

      setMessage("Payment record saved.");
      form.reset();
      setCategory("");
      setScreenshot(null);
      setIdCard(null);
      setCouponCode("");
    } catch {
      setMessage("We couldn’t save your payment record. Try uploading your receipt again.");
    } finally {
      setUploading(false);
    }
  };

  const upiURL = `upi://pay?pa=42373833491@sbi&pn=MUN&am=${amount}&cu=INR`;

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-forest-950 p-6 text-paper-100">
      <h1 className="display mb-8 mt-10 text-5xl md:text-6xl">Payment Portal</h1>

      <form
        onSubmit={handleUpload}
        className="w-full max-w-md border border-paper-100/15 bg-forest-900 p-6 md:p-8"
      >
        <label className="field-label" htmlFor="payment-category">
          Select Category
        </label>

        <select
          id="payment-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          disabled={uploading}
          className="field mb-5"
        >
          <option value="">-- Choose --</option>
          <option value="outsider">Outsider</option>
          <option value="bhu">BHU Student</option>
          <option value="iit">IIT BHU Student</option>
        </select>

        {amount && (
          <div className="relative flex flex-col items-center mb-4">
            <QRCode value={upiURL} size={150} fgColor="#0a1c15" bgColor="#efe6d1" />
            <p className="mt-4 text-center text-sm text-paper-200">
              Scan to pay via UPI
            </p>
          </div>
        )}

        {/* Coupon Code (Optional) */}
        <label className="field-label" htmlFor="payment-coupon">
          Coupon Code (if you have from Campus Ambassador)
        </label>
        <input
          id="payment-coupon"
          type="text"
          disabled={uploading}
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          placeholder="Enter your coupon code"
          className="field mb-5"
        />

        {/* ID Card Upload */}
        <label className="field-label" htmlFor="payment-id">
          Upload Your ID Card
        </label>
        <input
          id="payment-id"
          type="file"
          required
          disabled={uploading}
          accept="image/*"
          onChange={(e) => setIdCard(e.target.files?.[0] || null)}
          className="mb-5 w-full text-sm text-paper-100/70 file:mr-4 file:border-0 file:bg-paper-200 file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-wider file:text-forest-900"
        />

        {/* Payment Screenshot Upload */}
        <label className="field-label" htmlFor="payment-receipt">
          Upload Payment Screenshot
        </label>
        <input
          id="payment-receipt"
          type="file"
          required
          disabled={uploading}
          accept="image/*"
          onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
          className="mb-5 w-full text-sm text-paper-100/70 file:mr-4 file:border-0 file:bg-paper-200 file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-wider file:text-forest-900"
        />

        <button
          type="submit"
          disabled={uploading}
          className="btn-primary w-full"
        >
          {uploading ? "Uploading..." : "Submit Payment"}
        </button>

        {message && (
          <p role="status" className="mt-4 text-center text-sm text-paper-100/80">{message}</p>
        )}
      </form>
    </section>
  );
};

export default Payment;
