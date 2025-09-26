'use client';

import { processFile } from "@/app/fileProcessor";
import { generateRecipe } from "@/app/recipe";

export default function ProcessFileButton() {
  return (
    <>
    <button
      onClick={async () => {
        const result = await processFile();
        console.log(result);
      }}
      type="button"
      className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
    >
      Process File
    </button>
    <button
      onClick={async () => {
        const result = await generateRecipe();
        console.log(result);
      }}
      type="button"
      className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded-lg transition-colors"
    >
        Generate Recipe
    </button>
    </>
  );
}