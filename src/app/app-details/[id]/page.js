"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabaseClient"; 
import { motion } from "framer-motion";

export default function AppDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // New state variables for the form
  const [licenseInput, setLicenseInput] = useState("");
  const [statusMessage, setStatusMessage] = useState(""); 

  useEffect(() => {
    if (id) fetchAppDetail();
  }, [id]);

  async function fetchAppDetail() {
    const { data } = await supabase.from("apps").select("*").eq("id", id).single();
    setApp(data);
    setLoading(false);
  }

  // --- CHECK THE CODE FUNCTION ---
  async function checkLicense() {
    setStatusMessage("Checking...");

    const { data, error } = await supabase
      .from("licenses")
      .select("*")
      .eq("code", licenseInput)
      .single();

    if (error || !data) {
      setStatusMessage("❌ Invalid License Code.");
    } else {
      if (data.is_active) {
        setStatusMessage("✅ Success! License Redeemed.");
      } else {
        setStatusMessage("⚠️ This code has already been used.");
      }
    }
  }

  if (loading) return <div className="text-white p-10">Loading...</div>;
  if (!app) return <div className="text-white p-10">App not found.</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <button onClick={() => router.back()} className="absolute top-10 left-10 text-gray-400 hover:text-white">← Back</button>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gray-800 p-8 rounded-2xl border border-gray-700 max-w-md w-full text-center">
        <div className="w-24 h-24 bg-gray-700 rounded-xl mx-auto mb-6 overflow-hidden">
          <img src={app.icon_url} className="w-full h-full object-cover" />
        </div>
        
        <h1 className="text-3xl font-bold mb-2">{app.name}</h1>
        <p className="text-gray-400 mb-8">{app.description}</p>

        <div className="text-left space-y-3">
          <label className="text-sm font-bold text-gray-400">License Key</label>
          <input 
            type="text" 
            value={licenseInput}
            onChange={(e) => setLicenseInput(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-blue-500 focus:outline-none"
            placeholder="Enter your code..."
          />
          
          <button 
            onClick={checkLicense}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-all"
          >
            Redeem License
          </button>

          {statusMessage && (
            <p className="text-center font-bold mt-4 animate-pulse">
              {statusMessage}
            </p>
          )}
        </div>

      </motion.div>
    </div>
  );
}