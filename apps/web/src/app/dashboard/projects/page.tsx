"use client";

import { useState } from "react";

export default function ProjectsPage() {
  return (
    <div className="p-8 space-y-8 max-w-6xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">Your Projects</h2>
          <p className="text-zinc-500">Organize and manage your AI-generated video campaigns.</p>
        </div>
        <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-900/20">
          Create New Project ➕
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: "Tech Launch 2026", videos: 12, status: "Active" },
          { name: "Summer Sale Campaign", videos: 5, status: "Draft" },
          { name: "Brand Story Series", videos: 8, status: "Completed" }
        ].map((project) => (
          <div key={project.name} className="p-8 rounded-[2.5rem] bg-zinc-950 border border-white/5 hover:border-purple-500/20 transition-all group">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                📁
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-lg">{project.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500">{project.videos} Videos</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-700" />
                  <span className="text-xs text-purple-400 font-medium">{project.status}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        <button className="p-8 rounded-[2.5rem] border border-dashed border-white/5 hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-3 text-zinc-600 hover:text-zinc-400">
          <span className="text-3xl">📁</span>
          <span className="text-sm font-medium">Add to collection</span>
        </button>
      </div>
    </div>
  );
}
