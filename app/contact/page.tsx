"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const whatsappMessage = `Hello, my name is ${form.name}.
I want help with: ${form.service}.
Phone: ${form.phone}.
Message: ${form.message}`;

  return (
    <>
      <Navbar />

      <main className="px-6">

        {/* HERO */}
        <section className="max-w-4xl mx-auto py-16 text-center space-y-4">
          <h1 className="text-4xl font-bold">
            Talk to a CA/CS Expert Today
          </h1>

          <p className="text-gray-600">
            Get the right guidance for your business — quick, simple, and reliable.
          </p>

          {/* TRUST */}
          <div className="flex justify-center gap-6 text-sm text-gray-500 pt-2">
            <span>✔ Free Consultation</span>
            <span>✔ Fast Response</span>
            <span>✔ Expert Support</span>
          </div>
        </section>

        {/* MAIN GRID */}
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 py-12">

          {/* FORM */}
          <div className="bg-white shadow-xl rounded-2xl p-8 space-y-5">

            <h2 className="text-xl font-semibold">
              Book Free Consultation
            </h2>

            <p className="text-sm text-gray-500">
              Fill in your details — we’ll contact you within 10 minutes.
            </p>

            <input
              name="name"
              placeholder="Full Name"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              placeholder="Phone Number"
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={handleChange}
              required
            />

            <select
              name="service"
              className="w-full border p-3 rounded-lg"
              onChange={handleChange}
            >
              <option>Select Service</option>
              <option>Company Registration</option>
              <option>GST Registration</option>
              <option>ROC Compliance</option>
              <option>Other</option>
            </select>

            <textarea
              name="message"
              placeholder="Brief Requirement (optional)"
              className="w-full border p-3 rounded-lg"
              onChange={handleChange}
            />

            {/* PRIMARY CTA */}
            <a
              href={`https://wa.me/919381179877?text=${encodeURIComponent(
                whatsappMessage
              )}`}
              className="block text-center bg-green-600 text-white py-3 rounded-lg font-medium hover:scale-105 transition"
            >
              Continue on WhatsApp
            </a>

            {/* SECONDARY CTA */}
            <a
              href="tel:+91XXXXXXXXXX"
              className="block text-center border py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Call Now
            </a>

          </div>

          {/* CONTACT INFO */}
          <div className="space-y-8">

            <div>
              <h2 className="text-xl font-semibold mb-3">
                Contact Information
              </h2>

              <div className="text-gray-600 space-y-2">
                <p>📍 Flat No. 108, Global Enclave</p>
                <p>Gayatri Nagar, Vivekananda Nagar</p>
                <p>Kukatpally, Hyderabad - 500072</p>
                <p>Telangana, India</p>
              </div>
            </div>

            <div className="text-gray-600 space-y-2">
              <p>📞 +91 XXXXX XXXXX</p>
              <p>✉️ your@email.com</p>
            </div>

            {/* TRUST BOX */}
            <div className="bg-gray-50 p-6 rounded-xl shadow">
              <h3 className="font-semibold mb-2">
                Why Clients Choose Us
              </h3>

              <ul className="text-sm text-gray-600 space-y-1">
                <li>✔ 100+ Businesses Served</li>
                <li>✔ Fast Turnaround Time</li>
                <li>✔ Transparent Pricing</li>
                <li>✔ End-to-End Support</li>
              </ul>
            </div>

            {/* QUICK ACTION */}
            <div className="flex gap-4">
              <a
                href="https://wa.me/919381179877"
                className="bg-green-600 text-white px-4 py-2 rounded-lg"
              >
                WhatsApp
              </a>

              <a
                href="tel:+919381179877"
                className="border px-4 py-2 rounded-lg"
              >
                Call Now
              </a>
            </div>

          </div>

        </section>

        {/* MAP */}
        <section className="max-w-6xl mx-auto py-16">
          <iframe
            src="https://www.google.com/maps?q=Kukatpally,Hyderabad&output=embed"
            className="w-full h-[400px] rounded-2xl shadow"
            loading="lazy"
          ></iframe>
        </section>

      </main>

      <Footer />
    </>
  );
}