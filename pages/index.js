import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Portfolio from "../components/Portfolio";
import BlogPosts from "../components/Blog";
import { AboutTeaser } from "../components/About";
import { getSortedPostsData } from "../lib/posts";
import Footer from "../components/Footer";

export async function getStaticProps() {
  return { props: { articles: getSortedPostsData() } };
}

export default function Home({ articles }) {
  return (
    <div className="min-h-screen">
      <SEO
        title="Cornelius Owusu-Ansah — Software Engineer & Founder"
        description="Cornelius Owusu-Ansah is a Ghanaian software engineer, product builder, and co-founder of Gaderin based in Accra. Building scalable digital products, web systems, and consumer tech."
        canonical="/"
      />
      <Navbar />
      <main>
        <Hero />
        <Portfolio />
        <AboutTeaser />
        <BlogPosts articles={articles} />
      </main>
      <Footer />
    </div>
  );
}
