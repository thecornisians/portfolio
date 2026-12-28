import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import avatar from "../public/avatar.png";
import BeatMachine from "./BeatMachine";

export default function Hero() {
  const figure = useRef(null);

  const nod = (seconds) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    figure.current?.animate(
      [
        { transform: "none" },
        { transform: "translateY(4%) rotate(1.5deg)", offset: 0.3 },
        { transform: "none" },
      ],
      { duration: seconds * 900, easing: "ease-out" },
    );
    window.dispatchEvent(new Event("beat"));
  };

  return (
    <section className="wrap hero">
      <div className="hero-top">
        <div>
          <h1>
            <span>I’m Cornelius.</span> I build digital products and the odd beat.
          </h1>
          <p>
            Software engineer based in Accra, Ghana, and founder of{" "}
            <a href="https://thegaderin.com/">Gaderin</a>, a marketplace for
            discovering and booking experiences.{" "}
            <Link href="/portfolio">See my work</Link>, or make some
            noise first.
          </p>
        </div>
        <div className="avatar">
          <div ref={figure}>
            <Image
              src={avatar}
              alt="Cartoon of Cornelius in headphones, waving hi"
              style={{ width: "100%", height: "auto" }}
              sizes="(max-width: 740px) 150px, 330px"
              priority
            />
          </div>
        </div>
      </div>
      <BeatMachine onBeat={nod} />
    </section>
  );
}
