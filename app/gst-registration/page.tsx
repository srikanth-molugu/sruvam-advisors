import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function GSTRegistration() {
  return (
    <>
      <Navbar />

      <main className="px-6">

        {/* HERO */}
        <section className="max-w-6xl mx-auto py-20 grid md:grid-cols-2 gap-10 items-center">

          <div className="space-y-6">
            <p className="text-sm text-blue-600 font-semibold">
              GST Registration & Compliance
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Get GST Registration Done Quickly & Stay Compliant
            </h1>

            <p className="text-gray-600">
              From registration to return filing — complete GST support handled by experts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
              >
                Apply for GST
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
              <span>✔ 100+ GST Registrations</span>
              <span>✔ Fast Processing</span>
              <span>✔ Expert Support</span>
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
            GST Registration Starting at ₹499*
          </h2>
          <p className="text-gray-600 text-sm">
            Pricing may vary based on business requirements.
          </p>
        </section>

        {/* WHO NEEDS GST */}
        <section className="max-w-6xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Who Needs GST Registration?
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {[
              "Businesses above turnover limits",
              "E-commerce sellers",
              "Freelancers & service providers",
              "Interstate suppliers",
              "Online business owners",
              "Startups & growing companies",
            ].map((item) => (
              <div
                key={item}
                className="p-6 bg-white rounded-2xl shadow text-gray-700"
              >
                ✔ {item}
              </div>
            ))}

          </div>
        </section>

        {/* SERVICES */}
        <section className="max-w-6xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our GST Services
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-gray-700">

            {[
              "GST Registration",
              "GST Return Filing (GSTR-1, GSTR-3B)",
              "GST Amendments",
              "GST Cancellation",
              "GST Advisory & Notices",
              "Input Tax Credit Optimization",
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

        {/* BENEFITS */}
        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Benefits of GST Registration
            </h2>

            <div className="grid md:grid-cols-3 gap-8 text-gray-600">

              <div className="p-6 bg-white rounded-xl shadow">
                Legal Compliance
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Input Tax Credit Benefits
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Increased Credibility
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Interstate Business Expansion
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Avoid Penalties
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                Business Growth Opportunities
              </div>

            </div>
          </div>
        </section>

        {/* DOCUMENTS */}
        <section className="max-w-4xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-10">
            Documents Required
          </h2>

          <ul className="grid md:grid-cols-2 gap-4 text-gray-600">
            <li>• PAN Card</li>
            <li>• Aadhaar Card</li>
            <li>• Business Address Proof</li>
            <li>• Bank Account Details</li>
            <li>• Photograph</li>
          </ul>
        </section>

        {/* LEAD FORM */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">

            <h2 className="text-2xl font-bold text-center mb-6">
              Get Free GST Consultation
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
                <option>Business Type</option>
                <option>Service</option>
                <option>Trading</option>
                <option>Manufacturing</option>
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
            Stay GST Compliant Without Stress
          </h2>

          <p className="mb-6">
            Get expert support and avoid penalties.
          </p>

          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold"
          >
            Apply Now
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}