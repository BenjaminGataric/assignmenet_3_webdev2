"use client";
import { MovieSchema, movieSchema } from "@/schema/talk";
// import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
// import {} from "@/data/talks";
const label = "block text-sm font-medium text-slate-700 mb-1";
const textfield =
  "w-full roudned-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-cyan-500 focus:outline-none";
const errortext = "text-sm text-rose-600 mt-1";

const MovieForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MovieSchema>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      name: "",
      actorName: [],
      year: new Date(),
    },
  });
  return (
    <form className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="mb-4">
        <label className={label}>Title</label>
        <input type="text" className={textfield} />
        {errors.name && <p className={errortext}>{errors.name.message}</p>}
      </div>
      <div className="mb-4">
        <label className={label}>Actors</label>
        <input type="text" className={textfield} />
        {errors.actorName && (
          <p className={errortext}>{errors.actorName.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label className={label}>Year</label>
        <input type="date" className={textfield} />
        {errors.year && <p className={errortext}>{errors.year.message}</p>}
      </div>

      <button className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition cursor-pointer"></button>
    </form>
  );
};
export default MovieForm;
