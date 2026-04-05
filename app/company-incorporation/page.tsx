import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function CompanyIncorporation() {
  return (
    <>
      <Navbar />

      <main className="px-6">

        {/* HERO */}
        <section className="max-w-6xl mx-auto py-20 grid md:grid-cols-2 gap-10 items-center">

          <div className="space-y-6">
            <p className="text-sm text-blue-600 font-semibold">
              Company Registration Made Simple
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Register Your Company in India Without Hassle
            </h1>

            <p className="text-gray-600">
              Pvt Ltd, LLP, OPC — handled end-to-end by experts. From documentation to MCA approval.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium shadow hover:scale-105 transition"
              >
                Start Registration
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
              <span>✔ 100+ Companies Registered</span>
              <span>✔ Fast Approval</span>
              <span>✔ Transparent Pricing</span>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40"
            className="rounded-2xl shadow-xl"
          />

        </section>

        {/* PRICING HINT */}
        <section className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-bold mb-2">
            Company Registration Starting at ₹999*
          </h2>
          <p className="text-gray-600 text-sm">
            Final pricing depends on business type and requirements.
          </p>
        </section>

        {/* BENEFITS */}
        <section className="max-w-6xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Register a Company?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "Legal Recognition & Credibility",
              "Limited Liability Protection",
              "Easy Fundraising & Loans",
              "Separate Legal Entity",
              "Tax Benefits",
              "Scalable Business Structure",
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

        {/* TYPES */}
        <section className="max-w-6xl mx-auto py-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose the Right Business Structure
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                title: "Private Limited",
                desc: "Best for startups planning to scale and raise funding.",
              },
              {
                title: "LLP",
                desc: "Ideal for professionals & small businesses.",
              },
              {
                title: "OPC",
                desc: "Perfect for solo founders.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 border rounded-2xl hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
              </div>
            ))}

          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-gray-50 py-20">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">
              Simple 4-Step Process
            </h2>

            <div className="grid md:grid-cols-4 gap-8 text-gray-600">

              <div className="p-6 bg-white rounded-xl shadow">
                1. Name Approval
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                2. Document Collection
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                3. MCA Filing
              </div>

              <div className="p-6 bg-white rounded-xl shadow">
                4. Certificate Issued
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
            <li>• Passport Photos</li>
            <li>• Address Proof</li>
            <li>• Office Address Proof</li>
          </ul>
        </section>

        {/* LEAD FORM */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-2xl p-8">

            <h2 className="text-2xl font-bold text-center mb-6">
              Get Free Consultation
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
            Start Your Company Today
          </h2>

          <p className="mb-6">
            Don’t delay — get expert help and launch your business legally.
          </p>

          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold"
          >
            Get Started Now
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}