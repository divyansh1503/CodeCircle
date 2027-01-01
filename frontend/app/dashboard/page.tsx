import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Posts waiting for review</h1>
        <p className="mt-4 text-gray-700">
          Placeholder: the list of posts that need a review will appear here.
        </p>
      </main>
      <Footer />
    </div>
  );
}