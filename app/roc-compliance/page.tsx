import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function ROCCompliance() {
  return (
    <>
      <Navbar />

      <main className="px-6">

        {/* HERO */}
        <section className="max-w-6xl mx-auto py-20 grid md:grid-cols-2 gap-10 items-center">

          <div className="space-y-6">
            <p className="text-sm text-blue-600 font-semibold">
              ROC Compliance & Annual Filings
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Stay ROC Compliant Without Stress or Penalties
            </h1>

            <p className="text-gray-600">
              Annual filings, documentation, and compliance handled end-to-end by experts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
              >
                Get Compliance Support
              </Link>

              <a
                href="https://wa.me/91XXXXXXXXXX"
                className="border px-8 py-3 rounded-lg hover:bg-gray-100"
              >
                WhatsApp Expert
              </a>
            </div>

            {/* TRUST */}
            <div className="flex gap-6 text-sm text-gray-500 pt-2">
              <span>✔ 100+ Companies Managed</span>
              <span>✔ On-Time Filings</span>
              <span>✔ Expert CS Support</span>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1554224154-26032ffc0d07"
            className="rounded-2xl shadow-xl"
          />

        </section>

        {/* PRICING */}
        <section className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-bold mb-2">
            ROC Compliance Starting at ₹999*
          </h2>
          <p className="text-gray-600 text-sm">
            Pricing depends on company type and filings required.
          </p>
        </section>

        {/* WHAT IS ROC */}
        <section className="max-w-4xl mx-auto py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">
            What is ROC Compliance?
          </h2>

          <p className="text-gray-600">
            ROC compliance includes mandatory filings and legal obligations every company must complete annually under the Companies Act to remain active and legally compliant.
          </p>
        </section>

        {/* SERVICES */}
        <section className="max-w-6xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our ROC Compliance Services
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            {[
              "Annual Filing (AOC-4, MGT-7)",
              "Board Meeting Documentation",
              "Director KYC (DIR-3 KYC)",
              "Statutory Registers Maintenance",
              "Resolutions & Minutes Drafting",
              "Secretarial Audit",
            ].map((item) => (
              <div
                key={item}
                className="p-6 bg-white rounded-2xl shadow"
              >
                • {item}
              </div>
            ))}

          </div>
        </section>

        {/* RISKS */}
        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">
              Risks of Non-Compliance
            </h2>

            <div className="grid md:grid-cols-3 gap-8 text-gray-600">

              <div className="p-6 bg-white rounded-xl shadow">
                Heavy Penalties & Late Fees
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Director Disqualification
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Company Strike Off Risk
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Legal Notices
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Funding Difficulties
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Loss of Credibility
              </div>

            </div>
          </div>
        </section>

        {/* WHY US */}
        <section className="max-w-6xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8 text-gray-600">

            <div className="p-6 bg-white rounded-xl shadow">
              Expert CS Professionals
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              Timely Filing & Reminders
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              Complete Documentation Support
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              Hassle-Free Process
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              Compliance Tracking
            </div>

            <div className="p-6 bg-white rounded-xl shadow">
              Dedicated Support
            </div>

          </div>
        </section>

        {/* LEAD FORM */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">

            <h2 className="text-2xl font-bold text-center mb-6">
              Get ROC Compliance Support
            </h2>

            <form className="grid gap-4">

              <input
                type="text"
                placeholder="Full Name"
                className="border p-3 rounded-lg"
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="border p-3 rounded-lg"
                required
              />

              <select className="border p-3 rounded-lg">
                <option>Company Type</option>
                <option>Pvt Ltd</option>
                <option>LLP</option>
                <option>OPC</option>
              </select>

              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg hover:scale-105 transition">
                Request Callback
              </button>

            </form>

            <p className="text-sm text-gray-500 text-center mt-4">
              We’ll contact you within 10 minutes.
            </p>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Stay Compliant & Avoid Penalties
          </h2>

          <p className="mb-6">
            Let experts handle your ROC filings.
          </p>

          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold"
          >
            Get Started
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}