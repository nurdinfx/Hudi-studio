"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";

export default function AIAgentsPage() {
  const { user } = useUser();
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I am your AI Social Orchestrator. What is your goal for today? (e.g., 'Plan a 7-day TikTok campaign for my new tech startup')" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input) return;
    
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("http://localhost:3001/agents/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          message: input,
        }),
      });

      const data = await response.json();
      setMessages([...newMessages, { 
        role: "assistant", 
        content: data.content 
      }]);
    } catch (error) {
      console.error("Agent chat failed:", error);
      setMessages([...newMessages, { 
        role: "assistant", 
        content: "I'm having trouble connecting to my neural network. Please check if the backend is running!" 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-black overflow-hidden">
      {/* Sidebar - Agent Info */}
      <aside className="w-80 border-r border-white/5 p-6 space-y-8 bg-zinc-950/50">
        <div className="space-y-4 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-500 rounded-3xl mx-auto flex items-center justify-center text-4xl shadow-2xl shadow-purple-500/20">
            🤖
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-xl">Social Orchestrator</h3>
            <p className="text-zinc-500 text-xs uppercase font-bold tracking-widest">Powered by GPT-4o</p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Capabilities</h4>
          <div className="space-y-2">
            {[
              "Multi-Platform Campaigns",
              "AI Prompt Engineering",
              "Viral Hook Generation",
              "Social Trend Analysis"
            ].map(cap => (
              <div key={cap} className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-sm text-zinc-300">
                ✨ {cap}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative">
        <div className="flex-1 overflow-auto p-8 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xl p-4 rounded-3xl text-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-purple-600 text-white rounded-br-none' 
                : 'bg-zinc-900 text-zinc-300 rounded-bl-none border border-white/5'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-zinc-900 text-zinc-500 p-4 rounded-3xl rounded-bl-none border border-white/5 text-sm flex gap-1">
                <span className="animate-bounce">.</span>
                <span className="animate-bounce delay-75">.</span>
                <span className="animate-bounce delay-150">.</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-8 pt-0">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition-all" />
            <div className="relative flex bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask your Orchestrator anything..."
                className="flex-1 bg-transparent px-8 py-5 focus:outline-none text-white placeholder:text-zinc-600"
              />
              <button 
                onClick={handleSend}
                className="px-8 bg-white/5 hover:bg-white/10 text-white font-bold transition-all border-l border-white/10"
              >
                Send 🚀
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
