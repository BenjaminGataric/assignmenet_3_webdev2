"use client";
import { useState, useEffect, type SubmitEvent } from "react";
import { Talk } from "@/data/talks";
import MovieForm from "../components/MovieForm";

// shared tailwind classes for the inline edit form
const editLabel =
  "w-full rounded-lg  border border-slate-300 px-4 py-2 my-3 text-slate-900 focus:border-cyan-500 focus:outline-none";
const editButton =
  "rounded-lg px-3 py-1 text-sm font-semibold text-cyan-700 hover:bg-cyan-100 cursor-pointer";
const cancelButton =
  "rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer";

// main page component: shows the movie list and the add form side by side
// handles loading, editing and deleting movies through the API routes
const MovieBoard = () => {
  const [talks, setTalks] = useState<Talk[]>([]);
  const [loading, setLoading] = useState(true);
  // id of the movie currently being edited (null = not editing anything)
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState({
    name: "",
    actorname: "",
    year: "",
  });

  // load all movies once when the page first opens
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

  // called by MovieForm after a movie is created, adds it to the list without refetching
  const handleAdded = (talk: Talk) => {
    setTalks([...talks, talk]);
  };

  // switches a card into edit mode and fills the inputs with its current values
  // actors are joined into one comma separated string for the text box
  const startEditing = (talk: Talk) => {
    setEditingId(talk.id);
    setEditValues({
      name: talk.name,
      actorname: talk.actorname.join(", "),
      year: talk.year,
    });
  };

  // saves the edit: splits the actors back into an array and sends a PATCH
  const handleChange = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (editingId === null) return;

    const response = await fetch(`/api/talks/${editingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editValues.name,
        actorname: editValues.actorname
          .split(",")
          .map((actor) => actor.trim())
          .filter(Boolean),
        year: editValues.year,
      }),
    });

    if (!response.ok) {
      console.error("Could not update movie:", await response.text());
      return;
    }

    // swap the old movie for the updated one in state
    const updated: Talk = await response.json();
    setTalks((current) =>
      current.map((talk) => (talk.id === updated.id ? updated : talk)),
    );
    setEditingId(null);
  };

  // deletes a movie and removes it from the list if the server says ok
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
              {/* show the edit form for the selected movie, otherwise show its details */}
              {editingId === talk.id ? (
                <form onSubmit={handleChange} className="flex flex-col gap-2">
                  <input
                    className={editLabel}
                    required
                    value={editValues.name}
                    onChange={(e) =>
                      setEditValues({ ...editValues, name: e.target.value })
                    }
                    placeholder="Movie title"
                  />
                  <input
                    className={editLabel}
                    value={editValues.actorname}
                    onChange={(e) =>
                      setEditValues({
                        ...editValues,
                        actorname: e.target.value,
                      })
                    }
                    placeholder="Actors"
                  />
                  <input
                    className={editLabel}
                    required
                    type="date"
                    value={editValues.year}
                    onChange={(e) =>
                      setEditValues({ ...editValues, year: e.target.value })
                    }
                  />
                  <button type="submit" className={editButton}>
                    Save
                  </button>
                  <button
                    type="button"
                    className={cancelButton}
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <p className="font-semibold text-slate-900">{talk.name}</p>
                  <p className="text-sm text-slate-500">
                    Actors: {talk.actorname.join(", ")}
                  </p>
                  <p className="text-sm text-slate-500">Year: {talk.year}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      type="button"
                      onClick={() => startEditing(talk)}
                      className="rounded-lg px-3 py-1 text-sm font-semibold text-cyan-700 hover:bg-cyan-50 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWithdraw(talk.id)}
                      className="rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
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
