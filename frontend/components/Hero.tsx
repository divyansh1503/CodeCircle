import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 sm:text-5xl">
          Get feedback on your C code
        </h1>
        <p className="mt-4 text-lg text-gray-700">
          Post your program, get guiding questions from peers and mentors.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-block rounded bg-gray-400 px-6 py-3 font-semibold text-gray-900 hover:bg-gray-500"
        >
          Post your code
        </Link>
      </div>
      <div className="hidden h-64 items-center justify-center rounded bg-gray-200 text-gray-600 md:flex">
        [ image ]
      </div>
    </section>
  );
}