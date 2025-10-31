import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroBg from "../assets/1621386.jpg";
import logo from "../assets/Pharmatrack_logo.png";

export default function LandingPage() {
  return (
    <div className="w-full text-gray-800">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-4 bg-transparent">
        <div className="flex items-center gap-2">
          <div >
            <img src={logo} alt="logo" className="w-8 h-8 object-contain mix-blend-screen" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-500 via-yellow-400 to-green-400 bg-clip-text text-transparent animate-gradient-x">
            PharmaTrack
          </span>                 
        </div>

        <div className="flex gap-4">
          <Link to="/login">
            <button className="px-5 py-2 bg-yellow-400 text-blue-900 font-semibold rounded-lg hover:bg-yellow-300 hover:scale-105 transform transition-all">
              Login
            </button>
          </Link>
          <Link to="/register">
            <button className="px-5 py-2 border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-900 hover:scale-105 transform transition-all">
              Register
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative w-full h-screen flex flex-col items-center justify-center text-center text-white"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Subtle dark overlay for readability */}
        <div className="absolute inset-0 bg-black opacity-20"></div>

        <div className="relative z-10 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Welcome to <span className="text-yellow-400">PharmaTrack</span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100">
            Simplify medicine, supplier, and report management with a modern, secure, and intelligent platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/login">
              <button className="px-8 py-3 bg-yellow-400 text-blue-900 font-semibold rounded-lg shadow-lg hover:bg-yellow-300 hover:scale-105 transform transition-all">
                Login
              </button>
            </Link>
            <Link to="/register">
              <button className="px-8 py-3 border border-white text-white font-semibold rounded-lg shadow-lg hover:bg-white hover:text-blue-900 hover:scale-105 transform transition-all">
                Register
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gray-50">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-gray-800">Why Choose PharmaTrack?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "💊 Medicine Management", desc: "Track inventory, expiration, and stock levels easily." },
            { title: "🏭 Supplier Network", desc: "Manage supplier contacts and orders efficiently." },
            { title: "📈 Detailed Reports", desc: "Generate visual and insightful business reports." },
            { title: "🕒 Real-Time Updates", desc: "Stay in sync with instant updates and alerts." },
            { title: "🔒 Secure System", desc: "Your data is protected with modern authentication." },
            { title: "⚙️ Easy Integration", desc: "Seamlessly integrates with your business workflow." },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="p-8 rounded-3xl shadow-lg bg-white border border-gray-100 hover:shadow-2xl transition-all"
            >
              <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 px-6 text-center bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Our Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            { value: "500+", label: "Pharmacies Using PharmaTrack" },
            { value: "10K+", label: "Medicines Tracked" },
            { value: "1K+", label: "Suppliers Connected" },
            { value: "99.9%", label: "Uptime & Reliability" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-3xl shadow-lg bg-white text-gray-800 hover:shadow-2xl transition-all"
            >
              <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 px-6 text-center bg-gray-50">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-800">Our Partners</h2>
        <div className="flex flex-wrap justify-center items-center gap-12 max-w-6xl mx-auto">
          {[
            { name: "Partner 1", logo: "/assets/partner1.png" },
            { name: "Partner 2", logo: "/assets/partner2.png" },
            { name: "Partner 3", logo: "/assets/partner3.png" },
            { name: "Partner 4", logo: "/assets/partner4.png" },
            { name: "Partner 5", logo: "/assets/partner5.png" },
            { name: "Partner 6", logo: "/assets/partner6.png" },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
              className="w-32 h-32 flex items-center justify-center rounded-full bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all"
            >
              <img
                src={p.logo}
                alt={p.name}
                className="max-h-16 max-w-16 object-contain"
              />
            </motion.div>
          ))}
        </div>
      </section>


      {/* Blog/Updates Section */}
      <section className="py-20 px-6 text-center bg-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-gray-800">Latest Updates</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "New Feature Release", date: "Oct 10, 2025", desc: "We added real-time inventory alerts for pharmacies." },
            { title: "Integration Update", date: "Sep 28, 2025", desc: "Seamless connection with leading suppliers enabled." },
            { title: "Security Enhancement", date: "Sep 15, 2025", desc: "Improved authentication and data protection." },
          ].map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl shadow-lg border hover:shadow-2xl transition-all"
            >
              <h3 className="text-2xl font-semibold mb-2">{b.title}</h3>
              <p className="text-gray-400 text-sm mb-2">{b.date}</p>
              <p className="text-gray-600">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-yellow-400 text-center text-gray-900">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to streamline your pharmacy?</h2>
        <p className="mb-8 text-lg md:text-xl">Join today and take control of your business operations.</p>
        <Link to="/register">
          <button className="px-10 py-4 bg-white text-yellow-500 font-bold rounded-lg hover:bg-yellow-300 hover:text-white shadow-lg transition-all">
            Get Started
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 bg-gray-100 border-t">
        © {new Date().getFullYear()} PharmaTrack. All rights reserved.
      </footer>

    </div>
  );
}
