import Link from "next/link";
import { useRouter } from "next/router";
import CopyEmail from "./CopyEmail";

export default function Footer() {
  const { pathname } = useRouter();
  return (
    <footer>
      <div className="wrap">
        {pathname !== "/contact" && (
          <div className="cta">
            <h2>Let's build something together.</h2>
            <div>
              <Link href="/contact">
                <a className="button">Send me a note</a>
              </Link>
              <CopyEmail />
            </div>
          </div>
        )}
        <div className="colophon">
          <span>© {new Date().getFullYear()} Cornelius Owusu-Ansah</span>
          <div>
            <a href="https://github.com/thecornisians">GitHub</a>
            <a href="https://www.linkedin.com/in/corneliusoa/">LinkedIn</a>
            <a href="https://twitter.com/thecornisians">Twitter</a>
            <a href="https://cowans.substack.com">Substack</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
