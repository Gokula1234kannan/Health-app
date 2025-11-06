import React, { useState } from "react";
import { ethers } from "ethers";
import contractABI from "../contractABI.json";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";

const contractAddress = "0x10b76c98D6Ac9b6626e7cb6A0CC0A7985580489E";

function RecordPage() {
  const [account, setAccount] = useState(null);
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    userId: "",
    userName: "",
    disease: "",
    treatment: "",
  });

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
      toast.success("Wallet Connected");
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setRecords([]);
    toast.error("Wallet Disconnected");
  };

  const storeRecord = async () => {
    if (!form.userId || !form.userName || !form.disease || !form.treatment) {
      toast.warning("Please fill all fields first.");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        signer
      );

      const tx = await contract.storeRecord(
        form.userId,
        form.userName,
        form.disease,
        form.treatment
      );
      await tx.wait();

      toast.success("Record Stored Successfully!");
      setForm({ userId: "", userName: "", disease: "", treatment: "" });
    } catch {
      toast.error("Failed to store record!");
    }
  };

  const retrieveRecords = async () => {
    if (!account) return toast.warning("Connect wallet first!");

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        provider
      );

      const data = await contract.getRecords(account);
      setRecords(data);

      toast.success("Loaded Successfully!");
    } catch {
      toast.error("Error retrieving records!");
    }
  };

  const formatTimestamp = (ts) => new Date(Number(ts) * 1000).toLocaleString();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-white to-purple-200 p-4 sm:p-8 text-gray-900">
      <ToastContainer />

      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
        <Link to="/">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-700 drop-shadow-md text-center">
            🩺 Health Record System
          </h1>
        </Link>

        {account ? (
          <div className="flex items-center gap-3 bg-white/70 backdrop-blur-lg shadow-md px-5 py-2 rounded-xl border border-white/50">
            <span className="font-semibold">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
            <button
              onClick={disconnectWallet}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white text-sm transition"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg text-white shadow-md text-lg transition"
          >
            Connect Wallet
          </button>
        )}
      </header>

      {/* Grid Responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
        {/* Store Records */}
        <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-6 sm:p-8 border border-white/40 w-full">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-indigo-600">
            ➕ Store Patient Record
          </h2>

          <div className="space-y-4">
            {["userId", "userName", "disease"].map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field.replace(/^\w/, (c) => c.toUpperCase())}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              />
            ))}

            <textarea
              placeholder="Treatment"
              className="w-full p-3 border rounded-lg h-28 focus:ring-2 focus:ring-indigo-400"
              value={form.treatment}
              onChange={(e) => setForm({ ...form, treatment: e.target.value })}
            />

            <button
              onClick={storeRecord}
              disabled={!account}
              className={`w-full py-3 rounded-xl text-lg shadow-md transition ${
                account
                  ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                  : "bg-gray-400 text-gray-700 cursor-not-allowed"
              }`}
            >
              Store Record
            </button>
          </div>
        </div>

        {/* Retrieve Records */}
        <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-6 sm:p-8 border border-white/40 w-full">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-green-600">
            📂 Retrieve Records
          </h2>

          <button
            onClick={retrieveRecords}
            className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-lg mb-6 shadow-md transition w-full sm:w-auto"
          >
            Load Records
          </button>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {records.map((r, index) => (
              <div
                key={index}
                className="p-4 bg-white border rounded-xl shadow hover:shadow-xl transition"
              >
                <p>
                  <b>ID:</b> {r.userId}
                </p>
                <p>
                  <b>Name:</b> {r.userName}
                </p>
                <p>
                  <b>Disease:</b> {r.disease}
                </p>
                <p>
                  <b>Treatment:</b> {r.treatment}
                </p>
                <p>
                  <b>Stored:</b> {formatTimestamp(r.timestamp)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecordPage;
