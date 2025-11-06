import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 via-white to-blue-200 text-gray-800">
      <nav className="flex flex-wrap justify-between items-center px-4 sm:px-8 lg:px-10 py-4 bg-white/30 backdrop-blur-lg shadow-lg border-b border-white/50 sticky top-0 z-50">
        <Link to="/">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-900 drop-shadow text-center sm:text-left">
            🩺 Health Record System
          </h1>
        </Link>

        <Link to="/record" className="mt-3 sm:mt-0">
          <button className="px-4 sm:px-5 py-2 cursor-pointer bg-blue-900 text-white rounded-md hover:bg-blue-800 transition shadow-lg">
            Get Started
          </button>
        </Link>
      </nav>

      <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="max-w-xl text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-blue-900">
            Secure. Private.
            <br />
            <span className="text-blue-600">Decentralized Records.</span>
          </h1>

          <p className="text-gray-700 mt-6 text-base sm:text-lg leading-relaxed">
            Your medical history belongs to **you**, not hospitals. Store,
            access, and share health records safely using blockchain.
          </p>

          <div className="flex justify-center lg:justify-start gap-4 mt-8">
            <Link to="/record">
              <button className="px-6 sm:px-8 py-3 cursor-pointer bg-blue-900 text-white rounded-lg text-base sm:text-lg hover:scale-105 transition shadow-md">
                Get Started
              </button>
            </Link>
          </div>
        </div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/2966/2966486.png"
          className="w-56 sm:w-72 lg:w-[420px] animate-[float_4s_ease-in-out_infinite]"
          alt="hero"
        />
      </section>

      <section className="py-16 sm:py-20 px-6 sm:px-12 bg-white/60 backdrop-blur-xl border-y border-white/40">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-800 mb-10 sm:mb-12">
          How It Works
        </h2>

        <div className="grid gap-8 sm:gap-10 md:grid-cols-3 text-center">
          {[
            {
              title: "Connect Wallet",
              desc: "Verify identity securely using MetaMask.",
            },
            {
              title: "Store Records",
              desc: "Upload medical details encrypted & stored on blockchain.",
            },
            {
              title: "Access Anytime",
              desc: "Retrieve medical records instantly anywhere.",
            },
          ].map((step, index) => (
            <div
              key={index}
              className="p-6 bg-white shadow-xl rounded-2xl hover:shadow-2xl transition hover:-translate-y-2 border"
            >
              <span className="text-3xl sm:text-4xl font-black text-blue-700">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg sm:text-xl font-semibold text-blue-900">
                {step.title}
              </h3>
              <p className="text-gray-600 mt-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 px-6 sm:px-12 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
          Features
        </h2>
        <p className="text-gray-600 mt-3 text-base sm:text-lg mb-12 sm:mb-16">
          We focus on privacy, security & accessibility.
        </p>

        <div className="grid gap-8 sm:gap-10 md:grid-cols-3">
          {[
            {
              img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
              title: "Blockchain Security",
              desc: "No tampering. No data leaks. Fully decentralized.",
            },
            {
              img: "https://cdn-icons-png.flaticon.com/512/3202/3202926.png",
              title: "Instant Access",
              desc: "Retrieve records in seconds from anywhere.",
            },
            {
              img: "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
              title: "Patient-Controlled",
              desc: "Only you decide who can view your medical data.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl border hover:-translate-y-2 transition"
            >
              <img src={item.img} className="w-20 sm:w-24 mx-auto" />
              <h3 className="mt-4 text-lg sm:text-xl font-bold text-blue-800">
                {item.title}
              </h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 px-6 sm:px-12 bg-blue-100/60 backdrop-blur-xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-900 mb-8 sm:mb-10">
          What Users Say
        </h2>

        <div className="grid gap-6 sm:gap-10 md:grid-cols-2 max-w-5xl mx-auto">
          <div className="p-6 bg-white shadow-xl rounded-2xl border">
            <p className="italic text-sm sm:text-base">
              “Finally I can access my medical history anytime. Life saver!”
            </p>
            <h4 className="mt-4 font-semibold">— Avinash, Patient</h4>
          </div>

          <div className="p-6 bg-white shadow-xl rounded-2xl border">
            <p className="italic text-sm sm:text-base">
              “Easy and secure record management for our clinic.”
            </p>
            <h4 className="mt-4 font-semibold">— Dr. Avinash, Clinic Owner</h4>
          </div>
        </div>
      </section>

      <footer className="py-6 bg-blue-900 text-white text-center text-xs sm:text-sm">
        © 2025 HealthVault — Decentralized Health Record System
      </footer>
    </div>
  );
};

export default Home;
