import React, { useState } from "react";
import { ethers } from "ethers";
import contractABI from "../contractABI.json";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";

const contractAddress = "0x10b76c98D6Ac9b6626e7cb6A0CC0A7985580489E";

function RecordPage() {
  const [warning, setWarning] = useState("");
  const [lastAddress, setLastAddress] = useState(null);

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
      toast.success("Wallet Connected", {
        position: "top-right",
        autoClose: 2000,
      });
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setRecords([]); 
    toast.error("Wallet Disconnected", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const storeRecord = async () => {
   
    if (
      !form.userId.trim() ||
      !form.userName.trim() ||
      !form.disease.trim() ||
      !form.treatment.trim()
    ) {
      toast.warning("Please fill all fields before submitting.", {
        position: "top-right",
        autoClose: 2000,
      });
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
      toast.success("Record Stored Successfully!", {
        position: "top-right",
        autoClose: 2500,
      });

      setForm({ userId: "", userName: "", disease: "", treatment: "" });
    } catch (err) {
      toast.error(" Failed to store record!", {
        position: "top-right",
        autoClose: 2500,
      });
    }
  };

  const retrieveRecords = async () => {
    if (!account) {
      toast.warning("Please connect your wallet first!", {
        position: "top-right",
        autoClose: 2500,
      });
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        provider
      );

      const data = await contract.getRecords(account);
      setRecords(data);

      toast.success("Records Loaded Successfully!", {
        position: "top-right",
        autoClose: 2000,
      });
    } catch (err) {
      toast.error("Only contract owner can view stored records!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const formatTimestamp = (ts) => {
    if (!ts) return "—";
    const n = Number(ts.toString()); 
    return new Date(n * 1000).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-white to-purple-200 px-10 py-10 text-gray-900">
      <ToastContainer />

      {warning && (
        <div className="animate-pulse text-center mb-4 bg-red-500 text-white py-2 rounded-lg shadow-lg">
          {warning}
        </div>
      )}


      <header className="flex justify-between items-center mb-14">
        <Link to="/">
          <h1 className="text-4xl font-extrabold text-indigo-700 drop-shadow-md">
            🩺 Health Record System
          </h1>
        </Link>

        {account ? (
          <div className="flex items-center gap-4 bg-white/60 backdrop-blur-lg shadow-md px-5 py-2 rounded-xl border border-white/40">
            <span className="font-semibold text-gray-800">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
            <button
              onClick={disconnectWallet}
              className="bg-red-500 hover:bg-red-600 cursor-pointer transition px-4 py-2 rounded-lg text-white shadow"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            className="bg-green-600 hover:bg-green-700 transition cursor-pointer px-6 py-2 rounded-lg text-white shadow-md text-lg"
          >
            Connect Wallet
          </button>
        )}
      </header>

     
      <div className="grid grid-cols-2 gap-12">
       
        <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-white/40">
          <h2 className="text-2xl font-semibold mb-6 text-indigo-600">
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
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 h-28"
              value={form.treatment}
              onChange={(e) => setForm({ ...form, treatment: e.target.value })}
            ></textarea>

            <button
              onClick={storeRecord}
              disabled={!account}
              className={`w-full py-3 rounded-xl text-lg shadow-md transition cursor-pointer
    ${
      account
        ? "bg-indigo-600 hover:bg-indigo-700 text-white"
        : "bg-gray-400 text-gray-700 cursor-not-allowed"
    }
  `}
            >
              Store Record
            </button>
          </div>
        </div>

        
        <div className="bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-8 border border-white/40">
          <h2 className="text-2xl font-semibold mb-6 text-green-600">
            📂 Retrieve Records
          </h2>

          <button
            onClick={retrieveRecords}
            className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2 rounded-lg mb-6 shadow-md transition cursor-pointer"
          >
            Load Records
          </button>

          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {records.map((r, index) => (
              <div
                key={index}
                className="p-5 bg-white/80 border rounded-xl shadow hover:shadow-xl transition"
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
                  <b>Stored At:</b> {formatTimestamp(r.timestamp)}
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
