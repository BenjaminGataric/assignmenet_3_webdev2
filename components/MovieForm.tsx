"use client";
import { MovieSchema, movieSchema } from "@/schema/talk";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Talk } from "@/data/talks";

// onAdded lets the parent (MovieBoard) know when a new movie was saved
interface TalkProps {
  onAdded: (talk: Talk) => void;
}
const label = "block text-sm font-medium text-slate-700 mb-1";
const textfield =
  "w-full rounded-lg  border border-slate-300 px-4 py-2 my-3 text-slate-900 focus:border-cyan-500 focus:outline-none";
const errortext = "text-sm text-rose-600 mt-1";

// form for adding a new movie, uses react-hook-form with the zod schema for validation
const MovieForm = ({ onAdded }: TalkProps) => {
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MovieSchema>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      name: "",
      actorname: [],
      year: "",
    },
  });

  // only runs if the zod checks pass, then POSTs the movie to the API
  const onSubmit: SubmitHandler<MovieSchema> = async (data) => {
    setServerError("");
    const response = await fetch("/api/talks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      const created: Talk = await response.json();
      onAdded(created);
      reset(); // clear the form for the next movie
    } else {
      setServerError("The server SAID NO (" + response.status + ").");
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl border border-slate-200 p-6"
    >
      <div className="mb-4">
        <label className={label}>Title</label>
        <input {...register("name")} className={textfield} />
        {errors.name && <p className={errortext}>{errors.name.message}</p>}
      </div>
      <div className="mb-4">
        <label className={label}>Actors</label>
        {/* four boxes that fill actorname[0] to actorname[3], empty ones get filtered out by the schema */}
        <input {...register("actorname.0")} className={textfield} />
        <input {...register("actorname.1")} className={textfield} />
        <input {...register("actorname.2")} className={textfield} />
        <input {...register("actorname.3")} className={textfield} />
        {errors.actorname && (
          <p className={errortext}>{errors.actorname.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label className={label}>Year</label>
        <input type="date" {...register("year")} className={textfield} />
        {errors.year && <p className={errortext}>{errors.year.message}</p>}
      </div>

      <p className="text-sm text-red-900 mb-2">{serverError}</p>
      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
      >
        Add Movie
      </button>
    </form>
  );
};
export default MovieForm;
