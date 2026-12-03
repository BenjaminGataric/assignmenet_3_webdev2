"use client";
import { useState, useEffect } from "react";
import { Talk } from "@/data/talks";
import MovieForm from "../components/MovieForm";
const MovieBoard = () => {
  const [talks, setTalks] = useState<Talk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      const response = await fetch("/api/talks");
      const data: Talk[] = await response.json();
      setTalks(data);
      setLoading(false);
    };
    loadMovies();
  }, []);

  const handleAdded = (talk: Talk) => {
    setTalks([...talks, talk]);
  };

  const handleAccept = async (id: number) => {
    const response = await fetch("/api/talks/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accepted: true }),
    });
    if (response.ok) {
      const updated: Talk = await response.json();
      setTalks(talks.map((talk) => (talk.id === id ? updated : talk)));
    }
  };

  const handleWithdraw = async (id: number) => {
    const response = await fetch("/api/talks/" + id, { method: "DELETE" });
    if (response.ok) {
      setTalks(talks.filter((talk) => talk.id !== id));
    }
  };

  const loadingText = loading ? "Loading Movies.." : "";
  return (
    <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4 ">Movies List</h2>
        <p className="text-sm text-slate-500">{}</p>
        <ul className="flex flex-col gap-3">{/* map will go here */}</ul>
      </section>

      <section>
        <MovieForm onAdded={handleAdded} />
      </section>
    </main>
  );
};

export default MovieBoard;
