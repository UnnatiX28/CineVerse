"use client";

import { useState } from "react";
import MovieCard from "./components/MovieCard";

const movies = [
  { title: "Inception", genre: "Sci-Fi · Thriller", year: "2010", rating: 8.8, language: "Hollywood", color: "from-indigo-950 to-slate-900" },
  { title: "Interstellar", genre: "Sci-Fi · Drama", year: "2014", rating: 8.7, language: "Hollywood", color: "from-blue-950 to-zinc-900" },
  { title: "The Dark Knight", genre: "Action · Crime", year: "2008", rating: 9.0, language: "Hollywood", color: "from-neutral-800 to-black" },
  { title: "Dune", genre: "Adventure · Sci-Fi", year: "2021", rating: 8.0, language: "Hollywood", color: "from-amber-950 to-stone-900" },
  {title: "3 Idiots", genre: "Comedy · Drama", year: "2009", rating: 8.4, language: "Bollywood", color: "from-orange-950 to-stone-900",},
  {title: "12th Fail", genre: "Drama", year: "2023", rating: 8.7, language: "Bollywood", color: "from-amber-950 to-neutral-900",},
  {title: "RRR", genre: "Action · Drama", year: "2022", rating: 7.8, language: "South", color: "from-red-950 to-stone-900",},
  {title: "Bahubali", genre: "Action · Fantasy", year: "2015", rating: 8.0, language: "South", color: "from-yellow-950 to-neutral-900",},
];

export default function Home() {
  const [Search, setsearch] = useState("");
  const [selectedCategory,setSelectedCategory] = useState("All");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
    .toLowerCase()
    .includes(Search.toLowerCase());
    const matchesCategory = 
     selectedCategory === "All" ||
     movie.language === selectedCategory;
    const matchesGenre =
     selectedGenre === "All" ||
     movie.genre.toLowerCase().includes(selectedGenre.toLowerCase());

     return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#080b14] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <h1 className="text-2xl font-bold tracking-wide">
          Cine<span className="text-violet-400">Verse</span>
        </h1>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">My Watchlist</a>
        </div>

        <button className="rounded-full bg-violet-600 px-5 py-2 text-sm font-medium hover:bg-violet-500">
          Sign In
        </button>
      </nav>

      <section className="px-8 py-24 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-violet-400">
          Your Personal Movie Universe
        </p>

        <h2 className="mx-auto max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
          Discover stories
          <span className="block text-violet-400">worth watching.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-gray-400">
          Explore movies, discover hidden gems and find your next
          favourite film with CineVerse.
        </p>

        <div className="mx-auto mt-10 flex max-w-xl gap-3">
          <input
            type="text"
            placeholder="Search movies..."
            value={Search}
            onChange={(e) => setsearch(e.target.value)}
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-6 py-4 outline-none focus:border-violet-500"
          />
          <button className="rounded-full bg-violet-600 px-7 font-medium hover:bg-violet-500">
            Search
          </button>
        </div>
        <div className="mb-8 flex flex-wrap gap-3">
          {["All", "Bollywood", "Hollywood", "South"].map((category) => (
            <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-5 py-2 text-sm transition ${
              selectedCategory === category
              ? "bg-violet-600 text-white"
              : "bg-white/5 text-gray-300 hover:bg-white/10"
            }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <div className="mb-8 flex flex-wrap gap-3">
  {[
    "All",
    "Action",
    "Comedy",
    "Romance",
    "Thriller",
    "Horror",
    "Sci-Fi",
    "Drama",
    "Adventure",
    "Mystery",
    "Fantasy",
    "Animation",
    "Documentary",
    "Crime",
    "Musical",
  ].map((genre) => (
    <button
      key={genre}
      onClick={() => setSelectedGenre(genre)}
      className={`rounded-full px-4 py-2 text-sm transition ${
        selectedGenre === genre
          ? "bg-violet-600 text-white"
          : "bg-white/5 text-gray-300 hover:bg-white/10"
      }`}
    >
      {genre}
    </button>
  ))}
</div>

      <section className="px-8 pb-20">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm text-violet-400">HANDPICKED FOR YOU</p>
            <h3 className="mt-2 text-3xl font-bold">Popular Movies</h3>
          </div>
          <a href="#" className="text-sm text-violet-400 hover:text-violet-300">
            View all →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredMovies.length > 0 ? (
  filteredMovies.map((movie) => (
    <MovieCard
      key={movie.title}
      title={movie.title}
      year={movie.year}
      genre={movie.genre}
      rating={movie.rating}
      color={movie.color}
    />
  ))
) : (
  <p className="col-span-full py-10 text-center text-gray-400">
    No movies found. Try another title.
  </p>
)}
            
        </div>
      </section>

      <footer className="border-t border-white/10 px-8 py-7 text-center text-sm text-gray-500">
        © 2026 CineVerse. Discover your next favourite movie.
      </footer>
    </main>
  );
}
