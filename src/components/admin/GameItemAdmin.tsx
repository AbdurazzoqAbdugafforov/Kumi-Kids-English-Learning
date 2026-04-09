"use client";

import { useState, useEffect } from "react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { Trash2, Plus, RefreshCw, Layers } from "lucide-react";
import { KumiBadge } from "@/components/ui/KumiBadge";

interface GameItem {
  _id: string;
  type: "quiz" | "match" | "typing" | "grammar";
  question: string;
  options: string[];
  answer: string;
}

export function GameItemAdmin() {
  const [items, setItems] = useState<GameItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<"quiz" | "match" | "typing" | "grammar">("quiz");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [options, setOptions] = useState<string[]>(["", "", "", ""]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/game-items");
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setIsSubmitting(true);
    try {
      const payload = {
        type,
        question,
        answer,
        options: ["quiz", "match", "grammar"].includes(type)
          ? options.filter((o) => o.trim() !== "")
          : [],
      };

      const res = await fetch("/api/admin/game-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setMessage("Game Item added successfully! ✅");
        setQuestion("");
        setAnswer("");
        setOptions(["", "", "", ""]);
        loadItems(); // refresh list
      } else {
        setMessage("Error adding game item. ❌");
      }
    } catch (e) {
      setMessage("Network error. ❌");
    }
    setIsSubmitting(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this question?")) return;
    try {
      const res = await fetch("/api/admin/game-items/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        loadItems();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* ADD QUESTION FORM */}
      <KumiCard padding="md" bordered className="h-fit">
        <div className="mb-6">
          <KumiCardTitle className="flex items-center gap-2 m-0 text-xl">
            <Plus className="w-5 h-5 text-kumi-blue-dark" /> Add New Question
          </KumiCardTitle>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-extrabold text-kumi-muted mb-1 block">
              Game Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full rounded-2xl border-2 border-black/10 bg-white px-4 py-3 font-semibold text-kumi-text focus:border-kumi-blue focus:outline-none"
            >
              <option value="quiz">Quiz (Multiple Choice)</option>
              <option value="match">Match (Word to Translation)</option>
              <option value="typing">Typing (Type Exactly)</option>
              <option value="grammar">Grammar (Fill in the Blank)</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-extrabold text-kumi-muted mb-1 block">
              Question / Prompt
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Translate 'Apple'"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-2xl border-2 border-black/10 bg-white px-4 py-3 font-semibold text-kumi-text focus:border-kumi-blue focus:outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-extrabold text-kumi-muted mb-1 block">
              Correct Answer
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Olma"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-2xl border-2 border-black/10 bg-white px-4 py-3 font-semibold text-kumi-text focus:border-kumi-blue focus:outline-none"
            />
          </div>

          {["quiz", "match", "grammar"].includes(type) && (
            <div>
              <label className="text-sm font-extrabold text-kumi-muted mb-1 block">
                Options (Including correct answer!)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {options.map((opt, i) => (
                  <input
                    key={i}
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const newOptions = [...options];
                      newOptions[i] = e.target.value;
                      setOptions(newOptions);
                    }}
                    placeholder={`Option ${i + 1}`}
                    required={i < 2} // need at least 2 options
                    className="w-full rounded-2xl border-2 border-black/10 bg-white px-3 py-2 text-sm font-semibold text-kumi-text focus:border-kumi-blue focus:outline-none"
                  />
                ))}
              </div>
            </div>
          )}

          <div className="pt-2">
             <KumiButton type="submit" disabled={isSubmitting} className="w-full">
               {isSubmitting ? "Saving..." : "Save Question"}
             </KumiButton>
          </div>

          {message && (
             <div className="mt-4 bg-kumi-green/10 text-kumi-green-dark border-kumi-green/20 border-2 rounded-xl p-3 text-center text-sm font-bold">
               {message}
             </div>
          )}
        </form>
      </KumiCard>

      {/* QUESTION LIST */}
      <KumiCard padding="md" bordered className="flex flex-col h-[700px]">
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <KumiCardTitle className="flex items-center gap-2 m-0 text-xl">
             <Layers className="w-5 h-5 text-kumi-yellow-dark" /> Database ({items.length})
          </KumiCardTitle>
          <button 
             onClick={loadItems} 
             className="text-kumi-muted hover:text-kumi-text flex items-center gap-1 text-sm font-bold bg-black/5 hover:bg-black/10 px-3 py-1.5 rounded-full transition-colors"
          >
             <RefreshCw className="w-4 h-4"/> Refresh
          </button>
        </div>

        {loading ? (
           <div className="flex-1 flex items-center justify-center text-kumi-muted font-bold">Loading questions...</div>
        ) : items.length === 0 ? (
           <div className="flex-1 flex flex-col items-center justify-center text-center p-10 bg-black/5 rounded-2xl border-2 border-dashed border-black/10">
              <Layers className="w-10 h-10 text-black/20 mb-2" />
              <p className="text-kumi-muted font-bold">No questions found! Add some on the left.</p>
           </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border-2 border-black/5 p-4 flex gap-4 items-start justify-between shadow-sm hover:border-black/10 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex gap-2 items-center mb-1">
                    <span 
                      className={`text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md ${
                        item.type === "quiz" ? "bg-blue-100 text-blue-700" :
                        item.type === "match" ? "bg-yellow-100 text-yellow-700" :
                        item.type === "typing" ? "bg-red-100 text-red-700" :
                        "bg-green-100 text-green-700"
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>
                  <p className="font-extrabold text-kumi-text text-sm mb-1 truncate">{item.question}</p>
                  <p className="text-kumi-green-dark font-bold text-xs">
                     Answer: {item.answer}
                  </p>
                  {item.options && item.options.length > 0 && (
                     <p className="text-kumi-muted text-[10px] uppercase font-bold mt-2 truncate">
                       Opts: {item.options.join(", ")}
                     </p>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors flex-shrink-0"
                  title="Delete Question"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </KumiCard>
    </div>
  );
}
