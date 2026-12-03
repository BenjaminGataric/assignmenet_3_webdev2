"use client";
import MovieForm from "../components/MovieForm";
const MovieBoard = () => {
  return (
    <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section>
        <h2 className="text-2xl font-bold text-slate-900 mb-4 ">Movies List</h2>
        <p className="text-sm text-slate-500">{}</p>
        <ul className="flex flex-col gap-3">{/* map will go here */}</ul>
      </section>

      <section>
        <MovieForm />
      </section>
    </main>
  );
};

export default MovieBoard;
