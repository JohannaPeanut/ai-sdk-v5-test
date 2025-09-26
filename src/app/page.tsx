import ProcessFileButton from "@/app/components/ProcessFileButton";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <main className="text-center">
        <h1 className="text-3xl font-bold mb-8">File Processor</h1>
        <ProcessFileButton />
      </main>
    </div>
  );
}

