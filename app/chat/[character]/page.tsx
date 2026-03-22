import Link from "next/link";
import { notFound } from "next/navigation";
import { ChatShell } from "@/components/chat-shell";
import { getCharacter } from "@/lib/characters";

type ChatPageProps = {
  params: Promise<{
    character: string;
  }>;
};

export default async function ChatPage({ params }: ChatPageProps) {
  const { character } = await params;
  const selectedCharacter = getCharacter(character);

  if (!selectedCharacter) {
    notFound();
  }

  return (
    <main
      className="min-h-screen px-4 py-6 text-stone-100 sm:px-6"
      style={{ background: selectedCharacter.pageGlow }}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-full border border-white/10 bg-white/8 px-4 py-2 text-sm text-stone-200 transition hover:border-amber-200/40 hover:text-amber-50"
          >
            ← Back to characters
          </Link>
          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              Current character
            </p>
            <h1 className={`font-serif text-3xl ${selectedCharacter.accentText}`}>
              {selectedCharacter.name}
            </h1>
          </div>
        </div>

        <ChatShell character={selectedCharacter} />
      </div>
    </main>
  );
}
