"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type LeadFormFields = "name" | "phone" | "service";
type LeadFormErrors = Partial<Record<LeadFormFields, string>>;

function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
  });

  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: LeadFormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = "Enter valid 10-digit number";
    }

    if (!form.service || form.service === "Select Service") {
      newErrors.service = "Select a service";
    }

    return newErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSuccess(true);

    const message = `Hello, my name is ${form.name}. I need help with ${form.service}. My number is ${form.phone}`;

    window.open(
      `https://wa.me/917095520503?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setForm({ name: "", phone: "", service: "" });
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto card p-8">

        <h2 className="text-2xl font-bold text-center mb-6">
          Get Free Consultation
        </h2>

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-lg text-center mb-4">
            ✅ Request submitted! Redirecting to WhatsApp...
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-4">

          {/* NAME */}
          <div>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="input"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          {/* PHONE */}
          <div>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="input"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm">{errors.phone}</p>
            )}
          </div>

          {/* SERVICE */}
          <div>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              className="input"
            >
              <option>Select Service</option>
              <option>Company Incorporation</option>
              <option>GST Registration</option>
              <option>ROC Compliance</option>
              <option>Other</option>
            </select>
            {errors.service && (
              <p className="text-red-500 text-sm">{errors.service}</p>
            )}
          </div>

          <button type="submit" className="btn-primary">
            Request Callback
          </button>

        </form>

        <p className="text-sm text-gray-500 text-center mt-4">
          We’ll contact you within 10–15 minutes.
        </p>

      </div>
    </section>
  );
}

export default LeadForm;