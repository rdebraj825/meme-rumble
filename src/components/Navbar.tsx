import { NavLink } from "react-router";

export default function Navbar() {
  const mobileLink = ({ isActive }: { isActive: boolean }) =>
    `
    flex flex-col items-center justify-center gap-1
    text-xs font-semibold transition
    ${isActive ? "text-fuchsia-400" : "text-zinc-400"}
  `;

  const desktopLink = ({ isActive }: { isActive: boolean }) =>
    `
    block px-6 py-3 rounded-xl mb-2 font-semibold transition
    ${
      isActive
        ? "bg-fuchsia-500 text-zinc-950"
        : "text-zinc-400 hover:bg-zinc-800"
    }
  `;

  return (
    <>
      {/* ================= MOBILE BOTTOM NAV ================= */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-16 bg-zinc-950 border-t border-zinc-800 flex justify-around items-center">
        <NavLink to="/" className={mobileLink}>
          <span className="text-lg">🏠</span>
          Home
        </NavLink>

        <NavLink to="/dashboard/post-meme" className={mobileLink}>
          <span className="text-lg">🚀</span>
          Post
        </NavLink>

        <NavLink to="/dashboard/memes" className={mobileLink}>
          <span className="text-lg">🖼️</span>
          Memes
        </NavLink>
      </nav>

      {/* ================= DESKTOP SIDEBAR ================= */}
      <nav className="hidden md:flex md:flex-col md:w-64 md:sticky md:top-0 md:h-screen p-6 bg-zinc-950 border-r border-zinc-800">
        {/* Home / Brand */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `
            mb-6 px-6 py-4 rounded-2xl
            font-extrabold text-lg tracking-wide
            flex items-center justify-center gap-2 transition
            ${
              isActive
                ? "bg-linear-to-r from-fuchsia-500 to-cyan-400 text-zinc-950"
                : "bg-zinc-900 text-zinc-100 hover:scale-[1.02]"
            }
          `
          }
        >
          Meme Rumble
        </NavLink>

        <NavLink to="/dashboard/post-meme" className={desktopLink}>
          🚀 Post Meme
        </NavLink>

        <NavLink to="/dashboard/memes" className={desktopLink}>
          🖼️ All Memes
        </NavLink>
      </nav>
    </>
  );
}
