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
        description="Software engineer based in Accra, Ghana, and founder of Gaderin, a marketplace for discovering and booking experiences. See my projects and writing."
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
