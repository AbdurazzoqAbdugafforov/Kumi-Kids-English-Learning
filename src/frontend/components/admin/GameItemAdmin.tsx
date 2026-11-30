"use client";

import { useState, useEffect } from "react";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { Trash2, Layers, RefreshCw } from "lucide-react";
import { KumiBadge } from "@/frontend/components/ui/KumiBadge";

interface GameItem {
  _id: string;
  type: "quiz" | "match" | "translate" | "listen";
  question: string;
  options: string[];
  answer: string;
}

export function GameItemAdmin() {
  const [items, setItems] = useState<GameItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<"quiz" | "match" | "translate" | "listen">("quiz");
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
        setItems(data.items || data); // The API might return array directly or wrapped in items
      }
    } catch (error) {}
    setLoading(false);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleOptionChange = (index: number, val: string) => {
    const newOptions = [...options];
    newOptions[index] = val;
    setOptions(newOptions);
  };

  const handleCreate = async () => {
    setIsSubmitting(true);
    setMessage("");

    try {
      const res = await fetch("/api/admin/game-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, question, options, answer }),
      });

      if (!res.ok) throw new Error("Xato yuz berdi");
      
      setMessage("Item qo'shildi!");
      setQuestion("");
      setAnswer("");
      setOptions(["", "", "", ""]);
      loadItems();
    } catch (e: any) {
      setMessage(e.message || "Xato");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("O'chirilsinmi?")) return;
    try {
      const res = await fetch("/api/admin/game-items", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) loadItems();
    } catch (error) {}
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 shadow-sm border-2 border-slate-200">
        <h2 className="text-2xl font-black text-slate-800 mb-4 flex items-center gap-2">
          <Layers className="w-6 h-6" /> Qo'shish
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-slate-500 mb-1">
              Type
            </label>
            <select
              title="Type"
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full rounded-2xl border-2 border-slate-200 p-3 font-bold"
            >
              <option value="quiz">Speed Quiz</option>
              <option value="match">Match Pairs</option>
              <option value="translate">Translate</option>
              <option value="listen">Listen</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-500 mb-1">
              Question / Prompt
            </label>
            <input
              type="text"
              placeholder="e.g. Find the opposite of BIG"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-2xl border-2 border-slate-200 p-3 font-bold"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-500 mb-1">
              Correct Answer
            </label>
            <input
              type="text"
              placeholder="Must exactly match one option"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-2xl border-2 border-slate-200 p-3 font-bold"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-500 mb-1">
              Options (4 ta)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {options.map((opt, i) => (
                <input
                  key={i}
                  title={`Option ${i+1}`}
                  type="text"
                  placeholder={`Variant ${i + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  className="rounded-2xl border-2 border-slate-200 p-3 font-bold"
                />
              ))}
            </div>
          </div>

          {message && <p className="text-sm font-bold text-red-500">{message}</p>}

          <KumiButton onClick={handleCreate} disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Saqlanmoqda..." : "Item qo'shish"}
          </KumiButton>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 shadow-sm border-2 border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            Mavjud ({Array.isArray(items) ? items.length : 0})
          </h2>
          <KumiButton variant="outline" size="sm" onClick={loadItems}>
            <RefreshCw className="w-4 h-4" />
          </KumiButton>
        </div>

        {loading ? (
          <p className="text-sm font-bold text-slate-500">Loading...</p>
        ) : (
          <div className="space-y-2">
            {Array.isArray(items) && items.map((item) => (
              <div
                key={item._id}
                className="flex items-start justify-between bg-slate-50 p-4 rounded-2xl border-2 border-slate-100"
              >
                <div>
                  <div className="flex gap-2 items-center">
                    <KumiBadge label={item.type} />
                    <span className="font-extrabold text-slate-700">
                      {item.question}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-400 mt-1">
                    Answer: <span className="text-green-500">{item.answer}</span>
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="p-2 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  title="O'chirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
