import { gptOss, llama, model } from "@/app/model";
import { generateObject, generateText, Output } from "ai";
import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import z from "zod/v4";

export async function POST() {
  try {
    console.log("Processing file on server side...");
    


    console.log("Generating recipe with AI...");

    // Generate recipe using AI
const { object } = await generateObject({
  model: gptOss,
  schema: z.object({
    recipe: z.object({
      name: z.string(),
      ingredients: z.array(z.object({ name: z.string(), amount: z.string() })),
      steps: z.array(z.string()),
    }),
  }),
  prompt: "Generate a lasagna recipe.",
});

    console.log("AI Recipe generated successfully");
    console.log("Recipe:", object);

    return NextResponse.json({ recipe: object });

  } catch (error) {
    console.error("Error in process-file API:", error);

    if (error instanceof Error && error.message.includes("not found")) {
      return NextResponse.json({ error: "Upload not found" }, { status: 404 });
    } else if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
      return NextResponse.json(
        { error: "Unknown error occurred" },
        { status: 500 }
      );
    }
  }
}