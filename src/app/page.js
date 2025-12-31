"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient"; // <--- 2 DOTS (Correct for Home Page)

export default function Home() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchApps();
  }, []);

  async function fetchApps() {
    const { data, error } = await supabase.from("apps").select("*");
    if (error) console.error("Error fetching:", error);
    else setApps(data);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-4xl font-bold mb-8">My Apps</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {apps.map((app) => (
            <div 
              key={app.id}
              onClick={() => router.push(`/app-details/${app.id}`)} 
              className="p-6 bg-gray-800 rounded-xl border border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors"
            >
              <div className="w-12 h-12 bg-gray-700 rounded-lg mb-4 overflow-hidden">
                 <img src={app.icon_url} className="w-full h-full object-cover"/>
              </div>
              <h2 className="text-xl font-bold">{app.name}</h2>
              <p className="text-gray-400 mt-2">Click to Open</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}