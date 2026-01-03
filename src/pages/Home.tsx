import { Link } from "react-router";
import logo from "../assets/logo.png";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 overflow-hidden">
      {/* HERO */}
      <section
        className="
          min-h-screen
          flex flex-col items-center justify-center
          text-center
          px-6
        "
      >
        {/* LOGO */}
        <img
          src={logo}
          alt="Meme Rumble Logo"
          className="
            w-40 md:w-52
            mb-6
            drop-shadow-[0_10px_30px_rgba(217,70,239,0.35)]
            select-none
          "
        />

        <h1
          className="
            text-5xl md:text-7xl
            font-extrabold
            leading-tight
          "
        >
          Meme <span className="text-fuchsia-500">Rumble</span> 💥
        </h1>

        <p
          className="
            mt-6
            max-w-2xl
            text-zinc-400
            text-lg md:text-xl
          "
        >
          Upload a template. Start a timer. Let the internet decide the best
          meme.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/dashboard/post-meme"
            className="
              px-8 py-4
              rounded-3xl
              font-bold
              text-zinc-950
              bg-linear-to-r from-fuchsia-500 to-cyan-400
              hover:scale-105 transition
            "
          >
            Start Rumble 🚀
          </Link>

          <Link
            to="/sign-in"
            className="
              px-8 py-4
              rounded-3xl
              font-bold
              border border-zinc-700
              text-zinc-100
              hover:bg-zinc-900 transition
            "
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-24 bg-zinc-900/30">
        <h2 className="text-4xl font-extrabold text-center mb-16">
          How It Works 🧠
        </h2>

        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "Post a Template",
              desc: "Upload a base image to start a meme battle.",
              color: "border-fuchsia-500",
            },
            {
              step: "2",
              title: "Create Memes",
              desc: "Others add captions before time runs out.",
              color: "border-cyan-400",
            },
            {
              step: "3",
              title: "Vote & Win",
              desc: "Best meme wins the rumble.",
              color: "border-lime-400",
            },
          ].map(({ step, title, desc, color }) => (
            <div
              key={step}
              className={`
                bg-zinc-900
                border ${color}
                rounded-3xl
                p-6
                text-center
                hover:scale-105 transition
              `}
            >
              <div
                className="
                  w-12 h-12
                  rounded-full
                  bg-zinc-950
                  flex items-center justify-center
                  font-extrabold
                  mb-4 mx-auto
                "
              >
                {step}
              </div>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-zinc-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center px-6">
        <h2 className="text-4xl font-extrabold mb-6">
          Ready to Start the Chaos? 😈
        </h2>

        <Link
          to="/sign-up"
          className="
            inline-block
            px-10 py-4
            rounded-3xl
            font-bold
            text-zinc-950
            bg-yellow-400
            hover:bg-yellow-300
            transition
          "
        >
          Join Meme Rumble
        </Link>
      </section>
    </main>
  );
}
