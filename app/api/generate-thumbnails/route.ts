import { NextResponse } from "next/server";
import Together from "together-ai";

export async function POST(req: Request) {
  // Created per request so a missing key doesn't break `next build`.
  const together = new Together({ apiKey: process.env.TOGETHER_API_KEY });
  const { url } = await req.json();
  const prompt = url.includes("youtube")
    ? "MrBeast shocked face, red arrows, neon text, exploding money, YouTube thumbnail style, 1024x1024"
    : "professional YouTube thumbnail, high contrast, 1024x1024";

  const images = [];
  for (let i = 0; i < 8; i++) {
    const res = await together.images.generate({
      model: "black-forest-labs/FLUX.1-dev",
      prompt: prompt + ", variation " + (i + 1),
      width: 1024,
      height: 1024,
      steps: 30,
      response_format: "url",
    });
    images.push(res.data[0].url);
  }

  return NextResponse.json({ images });
}
