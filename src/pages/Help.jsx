import { useState } from "react";
import { FiHelpCircle, FiMail, FiPhone, FiMessageCircle } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Help() {
  const [query, setQuery] = useState("");

  const faqs = [
    { q: "How to add a new medicine?", a: "Click 'Add Medicine' button on the Medicines page and fill the form." },
    { q: "How to edit stock?", a: "Use the edit button on any medicine card or table row." },
    { q: "How to check expiry?", a: "The status badge shows 'Expiring Soon' or 'Expired'." },
    { q: "How to contact support?", a: "Use the contact form below or call/email us." },
  ];

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">🆘 Help Center</h1>

      {/* FAQ Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {faqs.map((faq, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -2 }}
            className="bg-white rounded-2xl shadow-md p-5 cursor-pointer hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
            <p className="text-gray-600 text-sm">{faq.a}</p>
          </motion.div>
        ))}
      </div>

      {/* Contact Support */}
      <motion.div
        whileHover={{ y: -2 }}
        className="bg-white rounded-2xl shadow-md p-6 max-w-xl mx-auto"
      >
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <FiMessageCircle /> Contact Support
        </h2>
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          rows={4}
          placeholder="Your Message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border px-3 py-2 rounded-lg mb-3 focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>

        <div className="mt-6 flex justify-around text-gray-600">
          <div className="flex items-center gap-2"><FiMail /> support@example.com</div>
          <div className="flex items-center gap-2"><FiPhone /> +91 12345 67890</div>
        </div>
      </motion.div>
    </div>
  );
}
