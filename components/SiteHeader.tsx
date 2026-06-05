import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/all-tools", label: "All Tools" },
  { href: "/category/image-tools", label: "Categories" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#EAEAEA] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="ToolKit home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#6D5DFE] text-lg font-bold text-white shadow-soft">T</span>
          <span className="text-xl font-semibold tracking-tight text-[#111827]">ToolKit</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#6B7280] md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-[#6D5DFE]">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/all-tools" className="hidden rounded-full border border-[#EAEAEA] px-5 py-2.5 text-sm font-semibold text-[#111827] transition hover:border-[#6D5DFE] hover:text-[#6D5DFE] sm:inline-flex">
          Explore Tools
        </Link>
      </div>
    </header>
  );
}
