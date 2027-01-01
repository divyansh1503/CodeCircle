import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Login" },
];

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-200">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4">
        <Link href="/" className="text-xl font-semibold text-gray-900">
          CodeCircle
        </Link>
        <ul className="flex flex-wrap gap-4 text-sm text-gray-800 sm:gap-8 sm:text-base">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}