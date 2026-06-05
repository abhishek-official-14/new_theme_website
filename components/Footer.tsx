import Link from "next/link";

const columns = [
  { title: "Explore", links: ["All Tools", "Image Tools", "Converters", "Text Tools"] },
  { title: "Popular Tools", links: ["Image Compressor", "PDF Converter", "Word Counter", "QR Generator"] },
  { title: "Company", links: ["About", "Contact", "Privacy", "Terms"] },
  { title: "Support", links: ["Help Center", "Feedback", "Report Issue", "Updates"] },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[#EAEAEA] bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#6D5DFE] text-lg font-bold text-white shadow-soft">T</span>
            <span className="text-xl font-semibold tracking-tight text-[#111827]">ToolKit</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#6B7280]">
            A clean collection of free online tools built to make everyday digital work faster, safer, and easier.
          </p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold text-[#111827]">{column.title}</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#6B7280]">
              {column.links.map((link) => (
                <li key={link}>
                  <Link href={link === "All Tools" ? "/all-tools" : link === "About" ? "/about" : "#"} className="transition hover:text-[#6D5DFE]">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#EAEAEA]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-[#6B7280] sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 ToolKit. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <span>100% Free</span>
            <span>Fast &amp; Secure</span>
            <span>No Sign Up</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
