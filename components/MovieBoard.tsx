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

  const handleChange = async (id: number) => {
    // change function goes here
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
        <p className="text-sm text-slate-500">{loadingText}</p>
        <ul className="flex flex-col gap-3">
          {talks.map((talk) => (
            <li
              key={talk.id}
              className="bg-white rounded-xl border border-slate-200 p-4"
            >
              <p className="font-semibold text-slate-900">{talk.name}</p>
              <p className="text-sm text-slate-500">
                Actors: {talk.actorName.join(", ")}
              </p>
              <p className="text-sm text-slate-500"> Year: {talk.year}</p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => handleWithdraw(talk.id)}
                  className="rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                >
                  Delete
                </button>
              </div>
              <div>
                <button className="rounded-lg px-3 py-1 text-sm font-semibold text-cyan-700 hover:bg-cyan-50 cursor-pointer">
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <MovieForm onAdded={handleAdded} />
      </section>
    </main>
  );
};

export default MovieBoard;
