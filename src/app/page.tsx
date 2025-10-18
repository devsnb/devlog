import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <div className="text-center space-y-6">
        <h1 className="text-7xl font-bold tracking-tighter">@devsnb</h1>
        <p className="text-2xl text-muted-foreground">
          Digital Craftsman. Building for the web.
        </p>
        <div>
          <Button asChild>
            <Link href="/about">More About Me</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
