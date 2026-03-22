import Image from "next/image";
import Link from "next/link";
import { characterList } from "@/lib/characters";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,248,214,0.55),_transparent_38%),linear-gradient(180deg,_#26170f_0%,_#120b08_45%,_#090506_100%)] px-6 py-12 text-stone-100">
      <div aria-hidden="true" className="starfield" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 h-56 w-[78rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(247,205,123,0.22)_0%,_rgba(247,205,123,0.02)_58%,_transparent_72%)] blur-3xl"
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <section className="flex flex-col gap-5 text-center">
          <p
            className="poster-enter mx-auto w-fit rounded-full border border-amber-200/20 bg-amber-200/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-amber-100/80"
            style={{ animationDelay: "40ms" }}
          >
            Hogwarts Character Chat
          </p>
          <div className="poster-enter space-y-4" style={{ animationDelay: "120ms" }}>
            <h1 className="font-serif text-5xl leading-tight text-amber-50 sm:text-6xl">
              The castle is listening. Choose who will answer.
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
              A single question can sound entirely different in the hands of a
              brilliant student, an old headmaster, or a professor with very
              little patience.
            </p>
          </div>
          <div className="poster-enter rune-divider text-xs uppercase tracking-[0.35em]" style={{ animationDelay: "200ms" }}>
            <span>Portrait Gallery</span>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {characterList.map((character, index) => (
            <Link
              key={character.id}
              href={`/chat/${character.id}`}
              className="poster-card poster-enter gold-frame group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1.5 hover:border-amber-200/40 hover:bg-white/12"
              style={{ animationDelay: `${220 + index * 120}ms` }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-80"
                style={{ background: character.panelTint }}
              />
              <div className="relative flex h-full flex-col gap-5">
                <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10">
                  <div
                    className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(0,0,0,0.12)_45%,rgba(5,4,4,0.82)_100%)]"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-x-6 top-0 z-10 h-20 rounded-b-[2rem] opacity-90 blur-2xl"
                    style={{ background: character.glow }}
                    aria-hidden="true"
                  />
                  <Image
                    src={character.imageSrc}
                    alt={character.imageAlt}
                    width={900}
                    height={1100}
                    className="h-[320px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.05]"
                    unoptimized
                  />
                  <div className="absolute inset-x-0 bottom-0 z-20 p-5">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-stone-200/75">
                          {character.house}
                        </p>
                        <h2 className="mt-2 font-serif text-3xl text-amber-50">
                          {character.name}
                        </h2>
                      </div>
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl text-stone-50 backdrop-blur-sm"
                        style={{ background: character.badge }}
                      >
                        {character.crest}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-stone-300/70">
                      Voice and temper
                    </p>
                    <p className="mt-2 max-w-xs text-sm leading-7 text-stone-300">
                      {character.previewLine}
                    </p>
                  </div>
                  <span className="text-right text-xs leading-5 text-stone-400">
                    Portrait source:
                    <span className="ml-1 text-stone-300">
                      {character.imageCreditLabel}
                    </span>
                  </span>
                </div>

                <p className="text-sm leading-7 text-stone-200/85">
                  {character.description}
                </p>

                <ul className="flex flex-wrap gap-2 text-xs text-stone-100/80">
                  {character.traits.map((trait) => (
                    <li
                      key={trait}
                      className={`rounded-full border bg-black/20 px-3 py-1.5 ${character.accentRing}`}
                    >
                      {trait}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-sm">
                  <span className="text-stone-300">Step into conversation</span>
                  <span
                    className={`rounded-full border px-3 py-1 font-medium transition group-hover:translate-x-1 ${character.accentText} ${character.accentRing}`}
                  >
                    Enter chamber
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </section>

        <section
          className="poster-enter grid gap-4 rounded-[2rem] border border-white/10 bg-black/20 p-6 text-sm leading-7 text-stone-300 md:grid-cols-3"
          style={{ animationDelay: "520ms" }}
        >
          <p>
            Three voices wait behind these doors.
          </p>
          <p>One enchantment beneath the surface, three very different presences.</p>
          <p>Choose wisely, or choose all three and compare their counsel.</p>
        </section>
      </div>
    </main>
  );
}
