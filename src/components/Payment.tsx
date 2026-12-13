import React, { useEffect, useState } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import QRCode from "react-qr-code";
import { useNavigate } from "react-router-dom";

const SUPABASE_URL = "https://oauanxichcsmshpzhfdb.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hdWFueGljaGNzbXNocHpoZmRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwMjU3NTEsImV4cCI6MjA3NTYwMTc1MX0.6Q6deCwHsaVIXkQtru1TGa_Q8npLHec5PWa4Zrn31qE";
const supabase: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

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

const Payment: React.FC = () => {

  const navigate = useNavigate();
  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      alert("Please log in to access the payment portal.");
      window.location.href = "/";
    }
  }, [navigate]);

  const [category, setCategory] = useState<string>("");
  const [amount, setAmount] = useState<number | null>(null);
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

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const value = e.target.value;
    setCategory(value);
    setAmount(categories[value]);
  };

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!screenshot || !idCard || !amount) {
      setMessage("⚠️ Please upload both payment screenshot and ID card.");
      return;
    }

    try {
      setUploading(true);

      // Upload Payment Screenshot
      const screenshotName = `${Date.now()}_${screenshot.name}`;
      const { error: screenshotError } = await supabase.storage
        .from("payment_screenshots")
        .upload(screenshotName, screenshot);

      if (screenshotError) throw screenshotError;

      const screenshotUrl = `${SUPABASE_URL}/storage/v1/object/public/payment_screenshots/${screenshotName}`;

      // Upload ID Card
      const idCardName = `${Date.now()}_${idCard.name}`;
      const { error: idError } = await supabase.storage
        .from("id_cards")
        .upload(idCardName, idCard);

      if (idError) throw idError;

      const idCardUrl = `${SUPABASE_URL}/storage/v1/object/public/id_cards/${idCardName}`;

      // Prepare Data for Database
      const paymentData: PaymentRecord = {
        name: localStorage.getItem("userName") || "Anonymous",
        email: localStorage.getItem("userEmail") || "Unknown",
        phone: localStorage.getItem("userPhone") || "N/A",
        category,
        amount,
        screenshot_url: screenshotUrl,
        id_card_url: idCardUrl,
        coupon_code: couponCode || "",
      };

      const { error: dbError } = await supabase.from("payments").insert([paymentData]);

      if (dbError) throw dbError;

      setMessage("✅ Payment record saved successfully!");
      setCategory("");
      setAmount(null);
      setScreenshot(null);
      setIdCard(null);
      setCouponCode("");
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`);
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
        <label className="field-label">
          Select Category
        </label>

        <select
          value={category}
          onChange={handleCategoryChange}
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
        <label className="field-label">
          Coupon Code (if you have from Campus Ambassador)
        </label>
        <input
          type="text"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          placeholder="Enter your coupon code"
          className="field mb-5"
        />

        {/* ID Card Upload */}
        <label className="field-label">
          Upload Your ID Card
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setIdCard(e.target.files?.[0] || null)}
          className="mb-5 w-full text-sm text-paper-100/70 file:mr-4 file:border-0 file:bg-paper-200 file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-wider file:text-forest-900"
        />

        {/* Payment Screenshot Upload */}
        <label className="field-label">
          Upload Payment Screenshot
        </label>
        <input
          type="file"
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
          <p className="mt-4 text-center text-sm text-paper-100/80">{message}</p>
        )}
      </form>
    </section>
  );
};

export default Payment;