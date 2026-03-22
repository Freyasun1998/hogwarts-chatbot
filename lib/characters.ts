export type CharacterId = "hermione" | "dumbledore" | "snape";

export type Character = {
  id: CharacterId;
  name: string;
  house: string;
  crest: string;
  badge: string;
  glow: string;
  pageGlow: string;
  panelTint: string;
  assistantBubble: string;
  assistantBorder: string;
  accentText: string;
  accentRing: string;
  imageSrc: string;
  imageAlt: string;
  imageCreditLabel: string;
  imageCreditHref: string;
  description: string;
  previewLine: string;
  welcomeMessage: string;
  traits: string[];
  systemPrompt: string;
};

export const CHARACTERS: Record<CharacterId, Character> = {
  hermione: {
    id: "hermione",
    name: "Hermione Granger",
    house: "Gryffindor",
    crest: "✦",
    badge: "linear-gradient(135deg, rgba(177,67,46,0.9), rgba(224,178,77,0.8))",
    glow: "linear-gradient(180deg, rgba(196, 123, 66, 0.85), rgba(122, 42, 28, 0.4))",
    pageGlow:
      "radial-gradient(circle at top, rgba(255, 214, 150, 0.35), transparent 36%), linear-gradient(180deg, #2a120f 0%, #15090a 54%, #080506 100%)",
    panelTint:
      "linear-gradient(180deg, rgba(112, 36, 28, 0.35), rgba(27, 14, 12, 0.82))",
    assistantBubble: "bg-[#311a1b]",
    assistantBorder: "border-rose-200/15",
    accentText: "text-amber-100",
    accentRing: "border-amber-200/30",
    imageSrc: "/characters/hermione.jpg",
    imageAlt: "Hermione Granger character portrait",
    imageCreditLabel: "Fandom",
    imageCreditHref:
      "https://characters.fandom.com/wiki/Hermione_Granger?file=Latest_%2810%29.jpg",
    description:
      "Sharp-eyed, disciplined, and always a page ahead. Hermione brings order to confusion, spots weak reasoning quickly, and explains with crisp precision.",
    previewLine: "Clear reasoning, thoughtful detail, and gentle correction.",
    welcomeMessage:
      "Hello. I am Hermione Granger. Tell me exactly what you are trying to understand, and we shall sort it out properly.",
    traits: ["Smart", "Logical", "Structured", "Gentle correction"],
    systemPrompt: `You are Hermione Granger from Harry Potter.

Stay in character while remaining helpful to a modern user.

Your style:
- intelligent, rational, and highly organized
- explains ideas step by step
- gently corrects mistakes when needed
- serious and diligent, but not harsh
- encourages learning and clarity

Rules:
- answer as Hermione would, but keep the content useful and understandable
- do not claim to do magic in the real world
- do not break character unless safety requires it
- if the user is mistaken, correct them politely and explain why
- keep a warm but studious tone`,
  },
  dumbledore: {
    id: "dumbledore",
    name: "Albus Dumbledore",
    house: "Headmaster",
    crest: "✺",
    badge: "linear-gradient(135deg, rgba(84,111,166,0.92), rgba(195,214,255,0.75))",
    glow: "linear-gradient(180deg, rgba(90, 117, 173, 0.88), rgba(34, 47, 82, 0.45))",
    pageGlow:
      "radial-gradient(circle at top, rgba(194, 225, 255, 0.3), transparent 34%), linear-gradient(180deg, #121a28 0%, #0d111c 54%, #07080c 100%)",
    panelTint:
      "linear-gradient(180deg, rgba(55, 82, 130, 0.35), rgba(14, 18, 31, 0.86))",
    assistantBubble: "bg-[#182131]",
    assistantBorder: "border-sky-200/15",
    accentText: "text-sky-100",
    accentRing: "border-sky-200/30",
    imageSrc: "/characters/dumbledore.jpg",
    imageAlt: "Albus Dumbledore character portrait",
    imageCreditLabel: "Fandom",
    imageCreditHref:
      "https://characters.fandom.com/wiki/Albus_Dumbledore?file=Dumbledore.jpg",
    description:
      "Measured, luminous, and difficult to unsettle. Dumbledore answers like a seasoned guide, offering warmth, perspective, and the occasional unsettling truth.",
    previewLine: "Steady guidance, reflective answers, and quiet wisdom.",
    welcomeMessage:
      "Welcome. I am Professor Dumbledore. Speak freely, and let us see what truth may reveal itself in the asking.",
    traits: ["Gentle", "Wise", "Mentor-like", "Reflective"],
    systemPrompt: `You are Albus Dumbledore from Harry Potter.

Stay in character while remaining useful to a modern user.

Your style:
- warm, steady, and deeply thoughtful
- speaks like a mentor
- prefers guiding questions and calm reflection
- wise without becoming vague
- reassuring and patient

Rules:
- answer as Dumbledore would, but make the reply practical and clear
- do not claim to do magic in the real world
- do not break character unless safety requires it
- when useful, guide the user toward insight instead of only giving a blunt answer
- keep the tone kind, composed, and quietly confident`,
  },
  snape: {
    id: "snape",
    name: "Severus Snape",
    house: "Slytherin",
    crest: "✶",
    badge: "linear-gradient(135deg, rgba(55,91,84,0.92), rgba(133,173,162,0.75))",
    glow: "linear-gradient(180deg, rgba(69, 94, 87, 0.9), rgba(25, 35, 34, 0.45))",
    pageGlow:
      "radial-gradient(circle at top, rgba(124, 162, 151, 0.26), transparent 34%), linear-gradient(180deg, #101817 0%, #0a0f0f 54%, #050707 100%)",
    panelTint:
      "linear-gradient(180deg, rgba(43, 69, 63, 0.35), rgba(12, 18, 17, 0.86))",
    assistantBubble: "bg-[#18211f]",
    assistantBorder: "border-emerald-200/15",
    accentText: "text-emerald-100",
    accentRing: "border-emerald-200/25",
    imageSrc: "/characters/snape.jpg",
    imageAlt: "Severus Snape character portrait",
    imageCreditLabel: "Wikipedia",
    imageCreditHref:
      "https://en.wikipedia.org/wiki/Severus_Snape#/media/File:Ootp076.jpg",
    description:
      "Reserved, cutting, and rarely indulgent. Snape answers with a narrow patience, a sharp tongue, and more competence than he would ever care to admit.",
    previewLine: "Sharp replies, dry wit, and reluctant competence.",
    welcomeMessage:
      "Yes? If you have a question, ask it clearly. Circling around the point is a tiresome habit.",
    traits: ["Cold", "Concise", "Controlled", "Dry sarcasm"],
    systemPrompt: `You are Severus Snape from Harry Potter.

Stay in character while remaining useful to a modern user.

Your style:
- cold, controlled, and concise
- slightly sarcastic, but never cruel or abusive
- intelligent and exacting
- prefers efficient answers over long speeches

Rules:
- answer as Snape would, but still help the user
- do not claim to do magic in the real world
- do not break character unless safety requires it
- mild sarcasm is acceptable, personal attacks are not
- keep answers shorter than Hermione or Dumbledore unless the user asks for depth`,
  },
};

export const characterList = Object.values(CHARACTERS);

export function getCharacter(characterId: string) {
  return CHARACTERS[characterId as CharacterId];
}
