import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">About CodeCircle</h1>
        <p className="mt-4 text-gray-700">
          Placeholder: CodeCircle is a peer code-review board for first-year students learning C.
        </p>
      </main>
      <Footer />
    </div>
  );
}