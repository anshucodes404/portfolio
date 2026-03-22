import Desktop from "@/components/Desktop";
import Background from "@/components/Background";

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden text-on-surface">
      <Background />
      <Desktop />
    </main>
  );
}

