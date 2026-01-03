import { useState } from "react";
import type { SetStateAction, Dispatch } from "react";

export default function SearchBar({
  search,
  setSearch,
}: {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
}) {
  const [input, setInput] = useState(search);

  const handleSearch = () => {
    setSearch(input.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="mb-6 flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search memes by title..."
        className="
          flex-1
          w-full
          rounded-2xl
          bg-zinc-900
          border border-zinc-800
          px-4 py-3
          text-zinc-100
          placeholder-zinc-500
          focus:outline-none
          focus:border-fuchsia-500
          focus:ring-1 focus:ring-fuchsia-500
        "
      />

      <button
        onClick={handleSearch}
        className="
          w-full sm:w-auto
          rounded-2xl
          bg-fuchsia-500
          px-5 py-3
          font-semibold
          text-zinc-950
          hover:bg-fuchsia-400
          active:scale-95
          transition
        "
      >
        Search
      </button>
    </div>
  );
}
