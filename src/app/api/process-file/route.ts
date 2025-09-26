import { llama } from "@/app/model";
import { generateText } from "ai";
import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";

export async function POST() {
  try {
    console.log("Processing file on server side...");
    
    const pdfData = await readFile(
      "public/anleitung-radverkehrsatlas-beteiligung-bb.pdf"
    );

    console.log("Generating summary with AI...");
    
    // Generate summary using AI
    
    // const { text, experimental_output } = await generateText({
    const { text } = await generateText({
      model: llama,
      // prompt: "Just a random word. Set the property WORD to a random word.",
    //   messages: [
    //     {
    //       role: "user",
    //       content: [
    //         {
    //           type: "text",
    //           text: `Tell a joke in 10 words.`,
    //         },
    //       ],
    //     },
    //   ],
    // experimental_output: Output.object({
    //       schema: z.object({
    //         word: z.string().nullable().describe("A random word"),
    //       }),
    //     }),
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Create a concise summary of the following PDF document. The summary should be written in German and capture the main points and insights of the document. Focus on clarity and conciseness. Use Markdown formatting for better readability (e.g., **bold**, *italic*, lists, etc.). Format links as inline links like: [example.com](https://www.example.com/).`,
              },
            ],
          },
          {
            role: "user",
            content: [
              { type: "file", data: pdfData, mediaType: "application/pdf" },
            ],
          },
        ],
    });
    console.log("AI Summary generated successfully");
    console.log("Summary:", text);
    
    return NextResponse.json({ summary: text });
    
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