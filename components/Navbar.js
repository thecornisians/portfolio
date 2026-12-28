import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  ["/portfolio", "Work"],
  ["/about", "About"],
  ["/blog", "Writing"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const { pathname } = useRouter();
  const [turn, setTurn] = useState(0);

  // The logo ticks round in time with the beat machine on the home page.
  useEffect(() => {
    const tick = () => setTurn((value) => value + 45);
    window.addEventListener("beat", tick);
    return () => window.removeEventListener("beat", tick);
  }, []);

  return (
    <header>
      <nav className="wrap nav" aria-label="Main">
        <Link href="/">
          <a className="brand" aria-label="Cornelius, home">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              aria-hidden="true"
              style={{ transform: `rotate(${turn}deg)` }}
            >
              {[0, 45, 90, 135].map((angle) => (
                <rect
                  key={angle}
                  x="12.5"
                  width="7"
                  height="32"
                  rx="3.5"
                  fill="currentColor"
                  transform={`rotate(${angle} 16 16)`}
                />
              ))}
            </svg>
            <span>Cornelius</span>
          </a>
        </Link>
        <div className="links">
          {links.map(([href, label]) => (
            <Link href={href} key={href}>
              <a aria-current={pathname.startsWith(href) ? "page" : undefined}>
                {label}
              </a>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
