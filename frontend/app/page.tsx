import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section className="mx-auto max-w-6xl px-4 pb-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Recent posts</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card title="Pointer swap bug" description="Short description of the problem goes here." />
            <Card title="Array out of bounds" description="Short description of the problem goes here." />
            <Card title="Crash when deleting a node" description="Short description of the problem goes here." />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}