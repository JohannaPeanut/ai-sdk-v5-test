export async function processFile() {
  console.log("Processing file...");
  
  try {
    const response = await fetch('/api/process-file', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to process file');
    }

    const data = await response.json();
    console.log("AI Summary generated successfully");
    console.log("Summary:", data.summary);
    
    return data.summary;
  } catch (error) {
    console.error("Error processing file:", error);
    throw error;
  }
}
