import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <section className="bg-gradient-to-r from-blue-50 via-white to-purple-100 py-20 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold">
            Complete Business Compliance Services
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            From company registration to taxation and compliance — everything handled by experts.
          </p>

          <div className="flex justify-center gap-4 mt-6">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition"
            >
              Get Free Consultation
            </Link>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              WhatsApp Us
            </a>
          </div>

          {/* TRUST */}
          <div className="flex justify-center gap-6 mt-6 text-sm text-gray-500">
            <span>✔ 100+ Clients</span>
            <span>✔ Fast Processing</span>
            <span>✔ Transparent Pricing</span>
          </div>
        </section>

        {/* SERVICES GRID */}
        <section className="max-w-6xl mx-auto py-20 px-6 grid md:grid-cols-2 gap-10">

          {[
            {
              title: "Company Incorporation",
              desc: "Register Pvt Ltd, LLP, OPC with complete support.",
              price: "Starting ₹999",
              link: "/company-incorporation",
            },
            {
              title: "GST Registration",
              desc: "Quick GST registration and compliance setup.",
              price: "Starting ₹499",
              link: "/gst-registration",
            },
            {
              title: "ROC Compliance",
              desc: "Annual filings, returns, and company compliance.",
              price: "Starting ₹999",
              link: "/roc-compliance",
            },
            {
              title: "Tax & Audit",
              desc: "Accounting, tax filing, and audit services.",
              price: "Custom Pricing",
              link: "/contact",
            },
          ].map((s) => (
            <div
              key={s.title}
              className="bg-white border rounded-2xl p-6 shadow hover:shadow-xl transition flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-semibold">{s.title}</h2>

                <p className="text-gray-600 mt-2">{s.desc}</p>

                <p className="text-blue-600 font-medium mt-3">
                  {s.price}
                </p>
              </div>

              <div className="mt-6 flex gap-3">
                <Link
                  href={s.link}
                  className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg"
                >
                  Learn More
                </Link>

                <a
                  href="https://wa.me/917095520503"
                  className="flex-1 text-center border py-2 rounded-lg"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          ))}

        </section>

        {/* HOW TO CHOOSE */}
        <section className="bg-gray-50 py-20 px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">
              Not Sure Which Service You Need?
            </h2>

            <p className="text-gray-600">
              Tell us your requirement and our experts will guide you to the right solution.
            </p>

            <Link
              href="/contact"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg"
            >
              Get Expert Guidance
            </Link>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-20 text-center px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Start Your Business Journey Today
          </h2>

          <p className="mb-6 opacity-90">
            Get expert help and stay compliant from day one.
          </p>

          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold"
          >
            Book Consultation
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}