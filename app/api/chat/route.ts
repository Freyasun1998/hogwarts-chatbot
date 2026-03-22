import { NextResponse } from "next/server";
import OpenAI from "openai";
import { getCharacter } from "@/lib/characters";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const model = "gpt-4.1-mini";

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is missing on the server." },
        { status: 500 },
      );
    }

    const body = (await request.json()) as {
      characterId?: string;
      messages?: ChatMessage[];
    };

    const character = getCharacter(body.characterId ?? "");
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const latestUserMessage = [...messages].reverse().find((message) => {
      return message.role === "user" && message.content.trim().length > 0;
    });

    if (!character) {
      return NextResponse.json(
        { error: "Unknown character selection." },
        { status: 400 },
      );
    }

    if (!latestUserMessage) {
      return NextResponse.json(
        { error: "Please send a message before requesting a reply." },
        { status: 400 },
      );
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const response = await client.responses.create({
      model,
      input: [
        {
          role: "system",
          content: character.systemPrompt,
        },
        ...messages.map((message) => ({
          role: message.role,
          content: message.content,
        })),
      ],
    });

    const reply = response.output_text.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "The model returned an empty reply." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat route error:", error);

    if (error instanceof OpenAI.APIError) {
      if (error.status === 429 || error.code === "insufficient_quota") {
        return NextResponse.json(
          {
            error:
              "Your OpenAI API account has no available quota right now. Please check billing and project usage, then try again.",
          },
          { status: 429 },
        );
      }

      if (error.status === 401) {
        return NextResponse.json(
          {
            error:
              "The OPENAI_API_KEY in .env.local is not being accepted. Please check that the key is correct, then restart the dev server.",
          },
          { status: 401 },
        );
      }
    }

    return NextResponse.json(
      {
        error:
          "The chat request failed on the server. Check your API key setup and try again.",
      },
      { status: 500 },
    );
  }
}
