import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "./components/LeadForm";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <section className="bg-soft py-24 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

            {/* LEFT */}
            <div className="space-y-6">
              <p className="text-sm font-semibold text-pink-500">
                Sruvam Advisors — Simplifying Business Compliance
              </p>

              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Register & Manage Your Business Without Compliance Stress
              </h1>

              <p className="text-lg text-gray-600">
                Company registration, GST, ROC compliance — handled end-to-end by experts.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="btn-primary">
                  Get Free Consultation
                </Link>

                <a
                  href="https://wa.me/919381179877"
                  className="btn-secondary"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="flex gap-6 pt-4 text-sm text-gray-500">
                <span>✔ 100+ Clients</span>
                <span>✔ Fast Processing</span>
                <span>✔ Transparent Pricing</span>
              </div>
            </div>

            {/* RIGHT */}
            <Image
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"
              alt="Business Consulting"
              width={800}
              height={600}
              className="rounded-2xl shadow-xl w-full h-auto"
            />

          </div>
        </section>

        {/* SERVICES */}
        <section className="max-w-6xl mx-auto py-24 px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold">
              Everything You Need to Run Your Business
            </h2>
            <p className="text-gray-600 mt-2">
              Simple, fast, and compliant services designed for growth.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">

            {[
              {
                title: "Company Incorporation",
                desc: "Start your Pvt Ltd, LLP or OPC with ease.",
                link: "/company-incorporation",
              },
              {
                title: "GST Registration",
                desc: "Get GST compliant quickly and smoothly.",
                link: "/gst-registration",
              },
              {
                title: "ROC Compliance",
                desc: "Stay compliant with filings and reports.",
                link: "/roc-compliance",
              },
              {
                title: "Tax & Audit",
                desc: "Complete accounting and audit support.",
                link: "/contact",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className="card p-6"
              >
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.desc}</p>
                <span className="text-pink-500 font-medium">
                  Get Started →
                </span>
              </Link>
            ))}

          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="bg-soft py-24 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-12">
              How It Works
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="card p-6">
                <h3 className="font-semibold mb-2">1. Submit Details</h3>
                <p>Tell us your requirement in 2 minutes.</p>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold mb-2">2. Expert Consultation</h3>
                <p>Our CA/CS guides you with the best approach.</p>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold mb-2">3. We Handle Everything</h3>
                <p>Sit back while we complete your process.</p>
              </div>

            </div>
          </div>
        </section>

        {/* LEAD FORM */}
          <LeadForm />

        {/* FINAL CTA */}
        <section className="py-20 text-center px-6 bg-soft">
          <h2 className="text-3xl font-bold mb-4">
            Still Confused? Talk to an Expert
          </h2>

          <p className="mb-6 text-gray-600">
            Get clarity before you start — no obligations.
          </p>

          <Link href="/contact" className="btn-primary">
            Book Consultation
          </Link>
        </section>

      </main>

      <Footer />
    </>
  );
}