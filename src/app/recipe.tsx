export async function generateRecipe() {
  console.log("Generating recipe...");

  try {
    const response = await fetch("/api/generate-recipe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to generate recipe");
    }

    const data = await response.json();
    console.log("AI Recipe generated successfully");
    console.log("Recipe:", data);

    return data.recipe;
  } catch (error) {
    console.error("Error generating recipe:", error);
    throw error;
  }
}
