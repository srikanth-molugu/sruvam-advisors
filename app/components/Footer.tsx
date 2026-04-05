import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20 px-6 py-12 text-sm">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-blue-600">
            Sruvam Advisors
          </h3>

          <p className="text-gray-600">
            End-to-end business compliance solutions for startups, SMEs, and growing companies across India.
          </p>

          {/* ✅ FIXED: Removed dynamic date */}
          <p className="text-gray-500 text-sm">
            © 2026 Sruvam Advisors. All rights reserved.
          </p>
        </div>

        {/* SERVICES */}
        <div className="space-y-3">
          <h4 className="font-semibold">Services</h4>

          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href="/company-incorporation" className="hover:text-blue-600">
                Company Incorporation
              </Link>
            </li>
            <li>
              <Link href="/gst-registration" className="hover:text-blue-600">
                GST Registration
              </Link>
            </li>
            <li>
              <Link href="/roc-compliance" className="hover:text-blue-600">
                ROC Compliance
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600">
                Tax & Audit
              </Link>
            </li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div className="space-y-3">
          <h4 className="font-semibold">Quick Links</h4>

          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-600">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-600">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT + CTA */}
        <div className="space-y-4">
          <h4 className="font-semibold">Contact</h4>

          {/* ✅ FIXED: Proper HTML structure */}
          <div className="text-gray-600 space-y-1">
            <p>📍 Flat No. 108, Global Enclave</p>
            <p>Usha Mullapudi Road, Bhagyanagar Colony</p>
            <p>Kukatpally, Hyderabad - 500072</p>
            <p>Telangana, India</p>
          </div>

          <a
            href="tel:+91XXXXXXXXXX"
            className="block text-blue-600 font-medium"
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/917095520503"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-green-600 font-medium"
          >
            💬 WhatsApp Chat
          </a>

          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2 rounded-lg font-medium mt-2"
          >
            Get Consultation
          </Link>
        </div>

      </div>

      {/* BOTTOM STRIP */}
      <div className="text-center text-gray-500 text-xs mt-10">
        Designed for fast, compliant business growth 🚀
      </div>
    </footer>
  );
}