import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-evenly p-24">
      <h1 className="text-4xl font-bold">Welcome to My Next.js App!</h1>
      <p className="mt-4 text-lg">This is a simple Next.js application with shadcn/ui.</p>
      <Button>Click Me</Button>
    </main>
  );
}
