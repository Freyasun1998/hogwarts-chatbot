"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, KeyboardEvent, startTransition, useState } from "react";
import type { Character } from "@/lib/characters";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatShellProps = {
  character: Character;
};

export function ChatShell({ character }: ChatShellProps) {
  const starterMessages: ChatMessage[] = [
    {
      role: "assistant",
      content: character.welcomeMessage,
    },
  ];
  const [messages, setMessages] = useState<ChatMessage[]>([
    ...starterMessages,
  ]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);

  const samplePrompts = [
    `I am standing at the edge of something new and I am not sure I am ready.`,
    `Explain this to me as though I were new to it, but not foolish.`,
    `If I asked for your honest advice, what would you say?`,
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput || isPending) {
      return;
    }

    const previousMessages = messages;
    const nextMessages: ChatMessage[] = [
      ...messages,
      {
        role: "user" as const,
        content: trimmedInput,
      },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsPending(true);

    startTransition(async () => {
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            characterId: character.id,
            messages: nextMessages,
          }),
        });

        const data = (await response.json()) as {
          reply?: string;
          error?: string;
        };

        if (!response.ok || !data.reply) {
          throw new Error(data.error || "Unable to generate a reply.");
        }

        setMessages((currentMessages) => [
          ...currentMessages,
          {
            role: "assistant",
            content: data.reply!,
          },
        ]);
      } catch (submissionError) {
        const message =
          submissionError instanceof Error
            ? submissionError.message
            : "Something went wrong.";

        setMessages(previousMessages);
        setInput(trimmedInput);
        setError(message);
      } finally {
        setIsPending(false);
      }
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSubmit(event as unknown as FormEvent<HTMLFormElement>);
    }
  }

  function handleClearChat() {
    setMessages(starterMessages);
    setInput("");
    setError("");
    setIsPending(false);
  }

  function handleUsePrompt(prompt: string) {
    setInput(prompt);
    setError("");
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <aside
        className="rounded-[2rem] border border-white/10 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
        style={{ background: character.panelTint }}
      >
        <div className="mb-6 overflow-hidden rounded-[1.7rem] border border-white/10 bg-black/25">
          <div className="relative h-80">
            <Image
              src={character.imageSrc}
              alt={character.imageAlt}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 320px"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.16)_42%,rgba(5,4,4,0.76)_100%)]"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-stone-100">
              <p className="text-xs uppercase tracking-[0.32em] text-stone-100/75">
                Your guide within the castle
              </p>
              <h2 className="mt-2 max-w-[12rem] font-serif text-4xl leading-tight">
                {character.name}
              </h2>
            </div>
          </div>
          <div className="border-t border-white/10 bg-black/30 px-5 py-4">
            <p className="text-sm leading-7 text-stone-100/85">
              {character.description}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-7 text-stone-300">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              Character and manner
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {character.traits.map((trait) => (
                <li
                  key={trait}
                  className={`rounded-full border bg-black/25 px-3 py-1 ${character.accentRing}`}
                >
                  {trait}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              What lies beneath
            </p>
            <p className="mt-2">
              The same enchantment powers every reply. What changes is the
              voice invited to the table.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
              Try an opening line
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {samplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleUsePrompt(prompt)}
                  className={`rounded-2xl border bg-black/20 px-3 py-2 text-left text-sm text-stone-200 transition hover:bg-black/30 ${character.accentRing}`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex rounded-full border border-white/10 px-4 py-2 text-stone-200 transition hover:border-amber-200/40 hover:text-amber-50"
          >
            Return to the gallery
          </Link>
        </div>
      </aside>

      <div
        className="flex min-h-[70vh] flex-col overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
        style={{ background: character.panelTint }}
      >
        <div className="border-b border-white/10 bg-black/20 px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="relative h-18 w-18 overflow-hidden rounded-[1.25rem] border border-white/10">
                <Image
                  src={character.imageSrc}
                  alt={character.imageAlt}
                  fill
                  className="object-cover object-top"
                  sizes="72px"
                />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
                  Now in conversation with
                </p>
                <h3 className={`mt-2 font-serif text-3xl ${character.accentText}`}>
                  {character.name}
                </h3>
                <p className="mt-1 text-sm text-stone-300">
                  {character.previewLine}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {character.traits.map((trait) => (
                <span
                  key={trait}
                  className={`rounded-full border bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-stone-300 ${character.accentRing}`}
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="parchment-panel flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          <div className="relative z-10 mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <p className="text-xs uppercase tracking-[0.35em] text-stone-400">
              Recorded exchange
            </p>
            <span className={`text-xs uppercase tracking-[0.3em] ${character.accentText}`}>
              {character.house}
            </span>
          </div>
          <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`relative z-10 flex gap-3 ${
                message.role === "assistant" ? "justify-start" : "justify-end"
              }`}
            >
              {message.role === "assistant" ? (
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                  <Image
                    src={character.imageSrc}
                    alt={character.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="44px"
                  />
                </div>
              ) : null}

              <article
                className={`max-w-3xl rounded-[1.5rem] px-4 py-4 text-sm leading-7 shadow-[0_10px_30px_rgba(0,0,0,0.2)] sm:px-5 ${
                  message.role === "assistant"
                    ? `mr-auto border ${character.assistantBorder} ${character.assistantBubble} text-stone-100`
                    : "ml-auto border border-sky-200/10 bg-[#182129] text-sky-50"
                }`}
              >
                <p className="mb-2 text-xs uppercase tracking-[0.3em] text-stone-400">
                  {message.role === "assistant" ? character.name : "You"}
                </p>
                <p className="whitespace-pre-wrap">{message.content}</p>
              </article>

              {message.role === "user" ? (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-200/10 bg-[#182129] text-sm font-semibold text-sky-100">
                  You
                </div>
              ) : null}
            </div>
          ))}

          {isPending ? (
            <div className="relative z-10 flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                <Image
                  src={character.imageSrc}
                  alt={character.imageAlt}
                  fill
                  className="object-cover object-top"
                  sizes="44px"
                />
              </div>
              <div
                className={`flex items-center gap-3 rounded-[1.5rem] border px-5 py-4 text-sm text-stone-300 ${character.assistantBorder} ${character.assistantBubble}`}
              >
                <span>{character.name} is composing a reply</span>
                
                <span className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-200/70" />
                  <span className="h-2 w-2 rounded-full bg-amber-200/50" />
                  <span className="h-2 w-2 rounded-full bg-amber-200/30" />
                </span>
              </div>
            </div>
          ) : null}
          </div>
        </div>

        <div className="border-t border-white/10 bg-black/20 px-4 py-4 sm:px-6">
          <form className="space-y-3" onSubmit={handleSubmit}>
            <label className="block text-sm text-stone-300" htmlFor="message">
              Your message
            </label>
            <textarea
              id="message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`What would you ask ${character.name} if they were standing before you?`}
              rows={4}
              className="w-full resize-none rounded-[1.5rem] border border-white/10 bg-white/6 px-4 py-3 text-sm text-stone-100 outline-none transition placeholder:text-stone-500 focus:border-white/25"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <p className="text-xs leading-6 text-stone-400">
                  Press <code>Enter</code> to send, or <code>Shift + Enter</code>{" "}
                  if your thought requires another line.
                </p>
                <p className="text-xs leading-6 text-stone-500">
                  The enchantment happens safely on the server. Your API key
                  never appears in the browser.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleClearChat}
                  className={`rounded-full border px-5 py-3 text-sm font-medium text-stone-200 transition hover:bg-white/8 ${character.accentRing}`}
                >
                  Clear the parchment
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-full px-5 py-3 text-sm font-medium text-stone-950 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
                  style={{ background: character.badge }}
                >
                  {isPending ? "Sending..." : `Send owl`}
                </button>
              </div>
            </div>
            {error ? (
              <p className="rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                {error}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
