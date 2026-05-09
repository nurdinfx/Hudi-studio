"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";

const PLATFORMS = [
  { 
    id: "tiktok", 
    dbId: "TIKTOK",
    name: "TikTok", 
    icon: "🎵", 
    color: "from-pink-500 to-red-500",
    description: "Post short-form viral videos automatically."
  },
  { 
    id: "instagram", 
    dbId: "INSTAGRAM",
    name: "Instagram", 
    icon: "📸", 
    color: "from-purple-500 to-pink-500",
    description: "Share Reels and Stories with AI automation."
  },
  { 
    id: "x", 
    dbId: "X",
    name: "X (Twitter)", 
    icon: "🐦", 
    color: "from-zinc-700 to-black",
    description: "Schedule threads and video posts effortlessly."
  },
  { 
    id: "youtube", 
    dbId: "YOUTUBE",
    name: "YouTube", 
    icon: "🎥", 
    color: "from-red-600 to-red-800",
    description: "Automate your Shorts and long-form content."
  }
];

export default function SocialAccountsPage() {
  const { user } = useUser();
  const [connecting, setConnecting] = useState<string | null>(null);
  const [connectedAccounts, setConnectedAccounts] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchAccounts();
    }
  }, [user]);

  const fetchAccounts = async () => {
    try {
      const response = await fetch(`http://localhost:3001/social/accounts/${user?.id}`);
      const data = await response.json();
      setConnectedAccounts(data);
    } catch (error) {
      console.error("Failed to fetch accounts:", error);
    }
  };

  const handleConnect = async (platform: any) => {
    setConnecting(platform.id);
    
    try {
      // Simulate OAuth Success and link in backend
      const response = await fetch("http://localhost:3001/social/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          platform: platform.dbId,
          accessToken: "mock_token_" + Math.random(),
          username: user?.username || user?.firstName || "Creator",
        }),
      });

      if (response.ok) {
        await fetchAccounts();
        alert(`${platform.name} connected successfully!`);
      }
    } catch (error) {
      console.error("Connection failed:", error);
      alert("Failed to connect account.");
    } finally {
      setConnecting(null);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Social Accounts</h2>
        <p className="text-zinc-500">Manage your connections and automate your social presence across platforms.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PLATFORMS.map((platform) => {
          const isConnected = connectedAccounts.some(acc => acc.platform === platform.dbId);
          
          return (
            <div 
              key={platform.id} 
              className="p-8 rounded-[2.5rem] bg-zinc-950 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${platform.color} opacity-5 blur-3xl group-hover:opacity-10 transition-all`} />
              
              <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <h3 className="font-bold text-xl">{platform.name}</h3>
                    </div>
                    <p className="text-zinc-500 text-sm max-w-[200px]">{platform.description}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all ${
                    isConnected 
                    ? "bg-green-500/10 text-green-500 border-green-500/20" 
                    : "bg-white/5 text-zinc-500 border-white/5"
                  }`}>
                    {isConnected ? "Connected ✅" : "Disconnected"}
                  </span>
                </div>

                <button 
                  onClick={() => handleConnect(platform)}
                  disabled={connecting === platform.id || isConnected}
                  className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${
                    isConnected
                    ? "bg-white/5 text-zinc-500 cursor-default"
                    : connecting === platform.id 
                      ? "bg-white/5 text-zinc-500 cursor-not-allowed" 
                      : `bg-gradient-to-r ${platform.color} text-white hover:scale-[1.01] shadow-lg`
                  }`}
                >
                  {isConnected ? "Account Linked" : connecting === platform.id ? "Connecting..." : `Connect ${platform.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-8 rounded-[2.5rem] bg-purple-600/5 border border-purple-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h4 className="font-bold text-lg">Autonomous AI Posting</h4>
          <p className="text-zinc-500 text-sm">Our AI Agent can post automatically to all connected accounts once verified.</p>
        </div>
        <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all">
          Enable Auto-Post
        </button>
      </div>
    </div>
  );
}
