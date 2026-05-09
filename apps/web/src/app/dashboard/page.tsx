"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useUser, SignOutButton } from "@clerk/nextjs";

export default function DashboardPage() {
  const { user } = useUser();
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchGenerations();
      // Auto-refresh every 10 seconds to catch finished videos
      const interval = setInterval(fetchGenerations, 10000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchGenerations = async () => {
    try {
      const response = await fetch(`http://localhost:3001/videos/user/${user?.id}`);
      const data = await response.json();
      setGenerations(data);
    } catch (error) {
      console.error("Failed to fetch generations:", error);
    }
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsGenerating(true);
    
    try {
      const response = await fetch("http://localhost:3001/videos/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          prompt: prompt,
          type: "text-to-video",
        }),
      });

      if (response.ok) {
        setPrompt("");
        fetchGenerations();
      }
    } catch (error) {
      console.error("Generation failed:", error);
      alert("Failed to start generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col bg-zinc-950">
        <div className="p-6 flex items-center gap-2 border-b border-white/5">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-500 rounded animate-pulse" />
          <span className="font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">HUDI-STUDIO</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { name: "Overview", icon: "🏠", href: "/dashboard" },
            { name: "Projects", icon: "📁", href: "/dashboard/projects" },
            { name: "Content Calendar", icon: "📅", href: "/dashboard/calendar" },
            { name: "AI Agents", icon: "🤖", href: "/dashboard/agents" },
            { name: "Social Accounts", icon: "📱", href: "/dashboard/social" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-zinc-400 hover:text-white transition-all group"
            >
              <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-4">
          <div className="p-4 rounded-2xl bg-purple-600/10 border border-purple-500/20">
            <p className="text-xs font-bold text-purple-400 mb-1">PRO PLAN</p>
            <p className="text-sm text-white mb-3">1,250 / 2,500 credits</p>
            <div className="w-full h-1.5 bg-purple-900/50 rounded-full overflow-hidden">
              <div className="w-1/2 h-full bg-purple-500" />
            </div>
          </div>
          <SignOutButton>
            <button className="w-full px-4 py-2 text-xs font-bold text-zinc-500 hover:text-red-400 border border-white/5 rounded-xl hover:bg-red-500/5 transition-all">
              Sign Out
            </button>
          </SignOutButton>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-auto bg-black relative">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/50 backdrop-blur-md sticky top-0 z-10">
          <h1 className="font-bold text-zinc-400">Dashboard / <span className="text-white">Overview</span></h1>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
              <span className="text-xs font-bold text-zinc-400">CREDITS:</span>
              <span className="text-xs font-bold text-white">1,250</span>
            </div>
            <img src={user?.imageUrl} className="w-8 h-8 rounded-full border border-white/10" alt="Avatar" />
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-6xl">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight">Welcome back, {user?.firstName || 'Explorer'}</h2>
            <p className="text-zinc-500">Your AI Social Agent is ready to automate your content today.</p>
          </div>

          {/* Real AI Generation Section */}
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-zinc-900 to-black border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 blur-[100px] -mr-32 -mt-32 rounded-full group-hover:bg-purple-600/20 transition-all duration-700" />
            
            <div className="relative z-10 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Generate AI Social Video</h3>
                <p className="text-zinc-400 text-sm">Describe your vision and our Agent will create the video and plan the posts.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. A futuristic cyberpunk city with flying neon cars..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-zinc-600"
                />
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt}
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:hover:bg-purple-600 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-purple-900/40 whitespace-nowrap"
                >
                  {isGenerating ? "Orchestrating..." : "Generate 🎬"}
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xl">Recent Generations</h3>
              <button onClick={fetchGenerations} className="text-sm text-zinc-500 hover:text-white transition-colors">Refresh 🔄</button>
            </div>
            
            {generations.length === 0 ? (
              <div className="h-48 rounded-3xl border border-dashed border-white/5 flex items-center justify-center text-zinc-600 italic">
                No videos generated yet. Start your first orchestration above!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {generations.map((gen, i) => (
                  <div key={i} className="rounded-3xl bg-zinc-950 border border-white/5 overflow-hidden group hover:border-purple-500/30 transition-all">
                    <div className="aspect-video bg-zinc-900 relative">
                      {gen.videoUrl ? (
                        gen.videoUrl.includes('pollinations') ? (
                          <img 
                            src={gen.videoUrl} 
                            alt={gen.prompt}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <video 
                            src={gen.videoUrl} 
                            controls 
                            className="w-full h-full object-cover"
                            poster={gen.thumbnailUrl}
                          />
                        )
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center space-y-3 p-8 text-center">
                          <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                          <p className="text-xs font-bold text-purple-400 uppercase tracking-widest">Generating Masterpiece...</p>
                          <p className="text-[10px] text-zinc-600 line-clamp-1">{gen.prompt}</p>
                        </div>
                      )}
                      <div className="absolute top-4 right-4">
                        <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          gen.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' : 'bg-purple-500/20 text-purple-400'
                        }`}>
                          {gen.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{gen.prompt}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-[10px] text-zinc-600">{new Date(gen.createdAt).toLocaleDateString()}</span>
                        <div className="flex gap-2">
                          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-xs">⬇️</button>
                          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-xs">📱 Post</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
