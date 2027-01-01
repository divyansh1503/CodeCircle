import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
        <p className="mt-4 text-gray-700">
          Placeholder: the login form will go here.
        </p>
      </main>
      <Footer />
    </div>
  );
}