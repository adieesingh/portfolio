import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function StatusBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="font-serif text-[1.45rem] leading-none tracking-tight text-ink hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          Adarsh <span className="italic text-accent">Singh</span>
        </a>

        <div className="flex items-center gap-4 md:gap-7">
          <nav aria-label="Primary" className="hidden sm:flex items-center gap-6 md:gap-7">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-ink-dim hover:text-ink transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>

      {/* Compact mobile anchor nav */}
      <nav
        aria-label="Mobile navigation"
        className="sm:hidden border-t border-line/70 px-6 py-2.5 flex items-center justify-between text-[12.5px] text-ink-dim"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:text-ink transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
