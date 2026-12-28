import Image from "next/image";
import Link from "next/link";
import portrait from "../public/corneliusoa2.jpg";
import seated from "../public/cornelius-seated.jpg";

export function AboutTeaser() {
  return (
    <section className="band">
      <div className="teaser">
        <div className="photo">
          <Image
            src={seated}
            alt="Cornelius smiling in an armchair, holding a small microphone"
            fill
            style={{ objectFit: "cover", objectPosition: "10% 33%" }}
            sizes="(max-width: 740px) 100vw, 40vw"
          />
        </div>
        <div>
          <h2>
            I’m a software engineer and founder based in Accra, Ghana.
          </h2>
          <p>
            Over the past five years, I’ve built digital products across{" "}
            <span className="whitespace-nowrap">e-commerce</span>, marketplaces and booking platforms. These days, I’m
            building Gaderin and exploring the intersection of technology,
            business and human experiences.
          </p>
          <p>
            Outside of work, I make beats, explore short films and write about
            what I’m learning across different disciplines.
          </p>
          <Link href="/about" className="link">
            More about me →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <section className="wrap page bio" id="about">
      <div>
        <h1>About me</h1>
        <p className="lede">
          I’m Cornelius Owusu-Ansah, a software engineer, founder and curious
          builder from Accra, Ghana.
        </p>
        <p>
          Over the past five years, I’ve built digital products across different
          industries, led engineering teams and developed a growing interest in
          how technology, product and business come together.
        </p>
        <h2>Building Gaderin</h2>
        <p>
          I founded <a href="https://thegaderin.com/">Gaderin</a> to change
          how people discover, book and share experiences across Africa.
        </p>
        <p>
          What started as an idea has grown into a marketplace supporting over
          250 hosts, facilitating thousands of bookings and processing over GH₵1
          million in transactions.
        </p>
        <p>
          Building Gaderin has challenged me to think beyond engineering, from
          product design and distribution to partnerships, community and
          building a sustainable business.
        </p>
        <h2>How I build</h2>
        <p>
          My technical background is primarily in React, Next.js, TypeScript,
          Node.js and MongoDB. I’m particularly interested in building products
          from zero to one, solving meaningful problems and understanding what
          makes people use and return to a product.
        </p>
        <h2>Off the clock</h2>
        <p>
          I make <Link href="/">beats</Link>, explore short films and{" "}
          <a href="https://cowans.substack.com">write about what I’m learning</a>
          . I’m curious about business, human behaviour, creativity and the
          ideas that shape how we live.
        </p>
      </div>
      <div>
        <Image
          src={portrait}
          alt="Cornelius smiling, in a black and red patterned shirt"
          style={{ width: "100%", height: "auto" }}
          // Larger than displayed, so it stays sharp on high-density screens
          sizes="(max-width: 740px) 120vw, 640px"
          priority
        />
      </div>
    </section>
  );
}
