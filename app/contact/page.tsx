"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ChangeEvent, useState } from "react";

type ContactFormErrors = Partial<Record<"name" | "phone" | "service", string>>;

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});

  const validate = () => {
    const newErrors: ContactFormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter a valid 10-digit Indian number";
    }

    if (!form.service || form.service === "Select Service") {
      newErrors.service = "Please select a service";
    }

    return newErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Remove error when user types
    if (name !== "message") {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const whatsappMessage = `Hello, my name is ${form.name}.
I want help with: ${form.service}.
Phone: ${form.phone}.
Message: ${form.message}`;

    window.open(
      `https://wa.me/919381179877?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    );
  };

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

            {/* NAME */}
            <div>
              <input
                name="name"
                placeholder="Full Name"
                className="w-full border p-3 rounded-lg"
                onChange={handleChange}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
            </div>

            {/* PHONE */}
            <div>
              <input
                name="phone"
                placeholder="Phone Number"
                className="w-full border p-3 rounded-lg"
                onChange={handleChange}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm">{errors.phone}</p>
              )}
            </div>

            {/* SERVICE */}
            <div>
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
              {errors.service && (
                <p className="text-red-500 text-sm">{errors.service}</p>
              )}
            </div>

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Brief Requirement (optional)"
              className="w-full border p-3 rounded-lg"
              onChange={handleChange}
            />

            {/* CTA */}
            <button
              onClick={handleSubmit}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:scale-105 transition"
            >
              Continue on WhatsApp
            </button>

            <a
              href="tel:+91XXXXXXXXXX"
              className="block text-center border py-3 rounded-lg hover:bg-gray-100 transition"
            >
              Call Now
            </a>

          </div>

          {/* CONTACT INFO (unchanged) */}
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-semibold mb-3">
                Contact Information
              </h2>

              <div className="text-gray-600 space-y-2">
                <p>📍 Flat No. 108, Global Enclave</p>
                <p>Usha Mullapudi Road, Bhagyanagar Colony</p>
                <p>Kukatpally, Hyderabad - 500072</p>
                <p>Telangana, India</p>
              </div>
            </div>

            <div className="text-gray-600 space-y-2">
              <p>📞 +91 70955 20503</p>
              <p>✉️ contact@sreesruvamadvisory.com</p>
            </div>
          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}